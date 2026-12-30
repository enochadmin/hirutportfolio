import { useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import SiteShell from "../components/SiteShell";
import CustomSelect from "../components/CustomSelect";

const email = process.env.REACT_APP_CONTACT_EMAIL || "";
const phone = process.env.REACT_APP_CONTACT_PHONE || "+251920938535";
const locationLabel = process.env.REACT_APP_CONTACT_LOCATION || "";

const TYPOLOGIES = [
  { value: "residential", label: "Residential villa or apartment (G+1 to G+4)" },
  { value: "mixed-use", label: "Mixed-use or commercial building" },
  { value: "sacred", label: "Sacred or community landmark" },
  { value: "interior", label: "Hospitality or retail interior" },
  { value: "landscape", label: "Courtyard landscape or wall mural" },
];

const TIMELINES = [
  { value: "immediate", label: "Ready to begin within 1 month" },
  { value: "quarter", label: "Planning for the next 2 to 3 months" },
  { value: "exploring", label: "Early concept exploration" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    senderEmail: "",
    typology: "residential",
    timeline: "quarter",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const channels = [
    { icon: Phone, label: "Phone / Direct line", value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` },
    email && { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    locationLabel && { icon: MapPin, label: "Based in", value: locationLabel },
  ].filter(Boolean);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.senderEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.senderEmail)) {
      next.senderEmail = "Enter a valid email address so we can reply.";
    }
    if (form.message.trim().length < 15) {
      next.message = "Share a short note about your site or goals (at least 15 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      setStatus({ type: "error", message: "Please review the highlighted fields before sending." });
      return;
    }

    const typeLabel = TYPOLOGIES.find((t) => t.value === form.typology)?.label || form.typology;
    const timeLabel = TIMELINES.find((t) => t.value === form.timeline)?.label || form.timeline;
    const subject = `Architecture brief from ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.senderEmail.trim()}`,
      `Project type: ${typeLabel}`,
      `Timeline: ${timeLabel}`,
      "",
      form.message.trim(),
    ].join("\n");

    if (!email) {
      setStatus({
        type: "info",
        message: `Email delivery is not configured on this build yet. Call ${phone} directly to discuss your brief.`,
      });
      return;
    }

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({
      type: "success",
      message: "Your email app should now be open with the prepared project brief.",
    });
  };

  return (
    <SiteShell>
      <section className="subpage-hero" aria-labelledby="contact-page-title">
        <div className="section-container">
          <div className="subpage-hero-grid">
            <div>
              <p className="eyebrow">Commission inquiry</p>
              <h1 id="contact-page-title" className="subpage-title">
                Start a <em>conversation.</em>
              </h1>
            </div>
            <p className="body-measure">
              Share the basics of your site, program, and timeline. For urgent site visits or quick
              consultations, reach out directly by phone.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-page-band">
        <div className="section-container contact-page-grid">
          <div className="contact-channels-col">
            <p className="mono-tag">Direct channels</p>
            <div className="channel-list">
              {channels.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <span className="channel-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="channel-text">
                      <span className="mono-tag">{label}</span>
                      <strong>{value}</strong>
                    </span>
                    {href && <ArrowUpRight size={18} aria-hidden="true" className="channel-arrow" />}
                  </>
                );
                return href ? (
                  <a key={label} href={href} className="channel-card">
                    {body}
                  </a>
                ) : (
                  <div key={label} className="channel-card">
                    {body}
                  </div>
                );
              })}
            </div>

            {!email && (
              <div className="status-banner is-info" role="note">
                <AlertCircle size={18} aria-hidden="true" />
                <p>
                  This deployment accepts direct phone inquiries at {phone}. Set{" "}
                  <code>REACT_APP_CONTACT_EMAIL</code> to enable email app handoff.
                </p>
              </div>
            )}
          </div>

          <form className="brief-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid-two">
              <div className="field-group">
                <label className="field-label" htmlFor="brief-name">Full name</label>
                <input
                  id="brief-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "brief-name-error" : undefined}
                  className={`field-input${errors.name ? " is-error" : ""}`}
                  placeholder="Your name"
                  onChange={(event) => {
                    setForm((f) => ({ ...f, name: event.target.value }));
                    if (errors.name) setErrors((e) => ({ ...e, name: "" }));
                  }}
                />
                {errors.name && (
                  <p id="brief-name-error" className="field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="brief-email">Email address</label>
                <input
                  id="brief-email"
                  name="senderEmail"
                  type="email"
                  autoComplete="email"
                  value={form.senderEmail}
                  aria-invalid={errors.senderEmail ? "true" : undefined}
                  aria-describedby={errors.senderEmail ? "brief-email-error" : undefined}
                  className={`field-input${errors.senderEmail ? " is-error" : ""}`}
                  placeholder="you@example.com"
                  onChange={(event) => {
                    setForm((f) => ({ ...f, senderEmail: event.target.value }));
                    if (errors.senderEmail) setErrors((e) => ({ ...e, senderEmail: "" }));
                  }}
                />
                {errors.senderEmail && (
                  <p id="brief-email-error" className="field-error" role="alert">
                    {errors.senderEmail}
                  </p>
                )}
              </div>
            </div>

            <div className="form-grid-two">
              <CustomSelect
                label="Project typology"
                value={form.typology}
                options={TYPOLOGIES}
                onChange={(val) => setForm((f) => ({ ...f, typology: val }))}
              />
              <CustomSelect
                label="Target timeline"
                value={form.timeline}
                options={TIMELINES}
                onChange={(val) => setForm((f) => ({ ...f, timeline: val }))}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="brief-message">Project brief</label>
              <textarea
                id="brief-message"
                name="message"
                rows={5}
                value={form.message}
                aria-invalid={errors.message ? "true" : undefined}
                aria-describedby={errors.message ? "brief-message-error" : undefined}
                className={`field-input field-textarea${errors.message ? " is-error" : ""}`}
                placeholder="Describe plot size, number of floors, atmosphere, or renovation goals."
                onChange={(event) => {
                  setForm((f) => ({ ...f, message: event.target.value }));
                  if (errors.message) setErrors((e) => ({ ...e, message: "" }));
                }}
              />
              {errors.message && (
                <p id="brief-message-error" className="field-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <Send size={16} aria-hidden="true" />
              <span>Prepare project brief</span>
            </button>

            {status && (
              <div
                role="status"
                className={`status-banner is-${status.type}`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <p>{status.message}</p>
              </div>
            )}
          </form>
        </div>
      </section>
    </SiteShell>
  );
}
