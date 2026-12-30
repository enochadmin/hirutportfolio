import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, LogOut, Upload } from "lucide-react";
import SiteShell from "../components/SiteShell";
import localProjects from "../data/projects";
import { supabase, supabaseConfigured } from "../lib/supabase";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export default function Admin() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) setProjects([]);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;
    let active = true;
    Promise.all([
      supabase.rpc("is_portfolio_admin"),
      supabase
        .from("projects")
        .select("slug,title,description,images,sort_order")
        .order("sort_order", { ascending: true }),
    ]).then(([access, result]) => {
      if (!active) return;
      if (access.error || access.data !== true) {
        setStatus({ type: "error", text: "This account is not on the portfolio admin allowlist." });
        return;
      }
      if (result.error) {
        setStatus({ type: "error", text: `Could not load project records: ${result.error.message}` });
        return;
      }
      setProjects(result.data || []);
    });
    return () => {
      active = false;
    };
  }, [session]);

  const signIn = async (event) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setStatus(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    setPassword("");
    if (error) setStatus({ type: "error", text: error.message });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setStatus({ type: "info", text: "Signed out." });
  };

  const initializeProjects = async () => {
    setBusy(true);
    const rows = localProjects.map((project, index) => ({
      slug: project.slug,
      title: project.title,
      description: project.description || "",
      images: project.images,
      sort_order: index,
    }));
    const { data, error } = await supabase.from("projects").upsert(rows, { onConflict: "slug" }).select();
    setBusy(false);
    if (error) {
      setStatus({ type: "error", text: `Could not import current galleries: ${error.message}` });
    } else {
      setProjects(data || []);
      setStatus({ type: "success", text: "Current project galleries imported. You can now edit details or add images." });
    }
  };

  const saveProject = async (project) => {
    setBusy(true);
    const { error } = await supabase
      .from("projects")
      .update({
        title: project.title,
        description: project.description,
        updated_at: new Date().toISOString(),
      })
      .eq("slug", project.slug);
    setBusy(false);
    setStatus(
      error
        ? { type: "error", text: `Could not save ${project.title}: ${error.message}` }
        : { type: "success", text: `Saved "${project.title}".` }
    );
  };

  const uploadImages = async (project, fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const invalidFile = files.find(
      (file) => !ACCEPTED_IMAGE_TYPES.includes(file.type) || file.size > MAX_IMAGE_BYTES
    );
    if (invalidFile) {
      setStatus({
        type: "error",
        text: `${invalidFile.name} is not a supported image or exceeds 10 MB.`,
      });
      return;
    }

    setBusy(true);
    setStatus(null);
    const uploadedUrls = [];
    for (const file of files) {
      const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
      const path = `${project.slug}/${crypto.randomUUID()}-${safeName}`;
      const { error } = await supabase.storage.from("portfolio-images").upload(path, file, {
        cacheControl: "31536000",
        contentType: file.type,
        upsert: false,
      });
      if (error) {
        setBusy(false);
        setStatus({ type: "error", text: `Upload stopped: ${error.message}` });
        return;
      }
      uploadedUrls.push(
        supabase.storage.from("portfolio-images").getPublicUrl(path).data.publicUrl
      );
    }

    const nextImages = [...(project.images || []), ...uploadedUrls];
    const { error } = await supabase.from("projects").update({ images: nextImages }).eq("slug", project.slug);
    setBusy(false);
    if (error) {
      setStatus({ type: "error", text: `Images uploaded, but the gallery did not update: ${error.message}` });
      return;
    }
    setProjects((current) =>
      current.map((item) => (item.slug === project.slug ? { ...item, images: nextImages } : item))
    );
    setStatus({
      type: "success",
      text: `Added ${uploadedUrls.length} image${uploadedUrls.length === 1 ? "" : "s"} to ${project.title}.`,
    });
  };

  return (
    <SiteShell>
      <section className="admin-band" aria-labelledby="admin-title">
        <div className="section-container admin-container">
          <div className="admin-header">
            <div>
              <p className="eyebrow">Private studio access</p>
              <h1 id="admin-title" className="section-title">Portfolio admin.</h1>
            </div>
            {session && (
              <button type="button" onClick={signOut} className="btn btn-secondary">
                <LogOut size={16} aria-hidden="true" />
                <span>Sign out</span>
              </button>
            )}
          </div>

          {!supabaseConfigured ? (
            <div className="status-banner is-warning" role="note">
              <AlertCircle size={20} aria-hidden="true" />
              <div>
                <strong>Connect Supabase to continue.</strong>
                <p>
                  Add the Supabase project URL and publishable key to environment variables, then
                  rebuild the site. The bundled portfolio remains live while admin editing is
                  disabled.
                </p>
              </div>
            </div>
          ) : !session ? (
            <form onSubmit={signIn} className="brief-form admin-login-card">
              <div className="field-group">
                <label className="field-label" htmlFor="admin-email">Email</label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="field-input"
                />
              </div>
              <button disabled={busy} aria-busy={busy} type="submit" className="btn btn-primary btn-full">
                {busy ? "Signing in..." : "Sign in"}
              </button>
            </form>
          ) : projects.length === 0 ? (
            <div className="brief-form">
              <p className="body-copy">
                No database project rows exist yet. Import the current portfolio galleries to begin
                managing them here.
              </p>
              <button
                disabled={busy}
                aria-busy={busy}
                type="button"
                onClick={initializeProjects}
                className="btn btn-primary"
              >
                Import current galleries
              </button>
            </div>
          ) : (
            <div className="admin-list">
              {projects.map((project) => (
                <article key={project.slug} className="brief-form admin-project-card">
                  <div className="field-group">
                    <label className="field-label" htmlFor={`title-${project.slug}`}>
                      Project title
                    </label>
                    <input
                      id={`title-${project.slug}`}
                      value={project.title}
                      onChange={(event) =>
                        setProjects((current) =>
                          current.map((item) =>
                            item.slug === project.slug
                              ? { ...item, title: event.target.value }
                              : item
                          )
                        )
                      }
                      className="field-input"
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor={`desc-${project.slug}`}>
                      Description
                    </label>
                    <textarea
                      id={`desc-${project.slug}`}
                      rows={3}
                      value={project.description || ""}
                      onChange={(event) =>
                        setProjects((current) =>
                          current.map((item) =>
                            item.slug === project.slug
                              ? { ...item, description: event.target.value }
                              : item
                          )
                        )
                      }
                      className="field-input field-textarea"
                    />
                  </div>
                  <div className="admin-card-actions">
                    <span className="mono-tag">
                      {(project.images || []).length} gallery image(s)
                    </span>
                    <div className="admin-btn-pair">
                      <label className="btn btn-secondary btn-sm file-trigger">
                        <Upload size={15} aria-hidden="true" />
                        <span>Add images</span>
                        <input
                          className="sr-only"
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          multiple
                          onChange={(event) => uploadImages(project, event.target.files)}
                        />
                      </label>
                      <button
                        disabled={busy}
                        aria-busy={busy}
                        type="button"
                        onClick={() => saveProject(project)}
                        className="btn btn-primary btn-sm"
                      >
                        Save project
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {status && (
            <div role="status" className={`status-banner is-${status.type}`}>
              {status.type === "success" ? (
                <CheckCircle2 size={18} aria-hidden="true" />
              ) : (
                <AlertCircle size={18} aria-hidden="true" />
              )}
              <p>{status.text}</p>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
