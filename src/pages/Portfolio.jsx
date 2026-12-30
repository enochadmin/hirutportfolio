import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Grid, Layers, List } from "lucide-react";
import SiteShell from "../components/SiteShell";
import CustomSelect from "../components/CustomSelect";
import useProjects from "../lib/useProjects";
import { PROJECT_CATEGORIES } from "../data/projects";

const SORT_OPTIONS = [
  { value: "featured", label: "Curated order" },
  { value: "plates", label: "Most plates first" },
  { value: "title", label: "Title (A to Z)" },
];

const VIEW_OPTIONS = [
  { id: "plates", label: "Plates", icon: Grid },
  { id: "deck", label: "3D Tilt", icon: Layers },
  { id: "index", label: "Index", icon: List },
];

export default function Portfolio() {
  const projects = useProjects();
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [view, setView] = useState("plates");

  const filtered = useMemo(() => {
    const base =
      category === "All"
        ? [...projects]
        : projects.filter((project) => project.category === category);
    if (sortBy === "plates") {
      base.sort((a, b) => (b.images?.length || 0) - (a.images?.length || 0));
    } else if (sortBy === "title") {
      base.sort((a, b) => a.title.localeCompare(b.title));
    }
    return base;
  }, [projects, category, sortBy]);

  return (
    <SiteShell>
      <section className="subpage-hero" aria-labelledby="archive-title">
        <div className="section-container">
          <div className="subpage-hero-grid">
            <div>
              <p className="eyebrow">Architectural archive</p>
              <h1 id="archive-title" className="subpage-title">
                Selected <em>works.</em>
              </h1>
            </div>
            <div className="subpage-hero-side">
              <p className="body-measure">
                Multi-storey urban concepts, sacred landmarks, family residences, hospitality
                interiors, and public landscape studies presented across {projects.length} curated
                project files.
              </p>
              <p className="mono-tag">
                SHOWING {String(filtered.length).padStart(2, "0")} OF {String(projects.length).padStart(2, "0")} PROJECTS
              </p>
            </div>
          </div>

          <div className="archive-toolbar">
            <div className="filter-pills" role="group" aria-label="Filter projects by typology">
              {PROJECT_CATEGORIES.map((cat) => {
                const isSelected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isSelected}
                    className={`pill-btn${isSelected ? " is-selected" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="archive-toolbar-right">
              <div className="archive-sort">
                <CustomSelect
                  label="Sort archive"
                  value={sortBy}
                  options={SORT_OPTIONS}
                  onChange={setSortBy}
                />
              </div>

              <div className="view-toggle" role="group" aria-label="Archive layout mode">
                {VIEW_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = view === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      className={`view-toggle-btn${active ? " is-selected" : ""}`}
                      onClick={() => setView(opt.id)}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="archive-content">
        <div className="section-container">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <h2>No projects match this filter.</h2>
              <p>Reset the category filter to view every architectural study.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setCategory("All")}
              >
                Show all projects
              </button>
            </div>
          ) : view === "index" ? (
            <div className="schedule-table-wrap">
              <table className="schedule-table">
                <caption className="sr-only">Architectural project schedule</caption>
                <thead>
                  <tr>
                    <th scope="col">Code</th>
                    <th scope="col">Project</th>
                    <th scope="col">Category</th>
                    <th scope="col">Scale</th>
                    <th scope="col">Elevation</th>
                    <th scope="col">Plates</th>
                    <th scope="col"><span className="sr-only">Action</span></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((project) => (
                    <tr key={project.slug}>
                      <td><span className="mono-tag">{project.code}</span></td>
                      <td>
                        <Link to={`/portfolio/${project.slug}`} className="table-project-link">
                          <img src={project.images[0]} alt="" className="table-thumb" loading="lazy" />
                          <span>{project.title}</span>
                        </Link>
                      </td>
                      <td>{project.category}</td>
                      <td><span className="mono-tag">{project.scale}</span></td>
                      <td><span className="mono-tag">{project.elevation}</span></td>
                      <td><span className="mono-tag">{project.images.length}</span></td>
                      <td className="table-action-cell">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          className="inline-arrow-link"
                          aria-label={`Open ${project.title}`}
                        >
                          <span>View</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className={view === "deck" ? "archive-tilt-grid" : "archive-plates-grid"}>
              {filtered.map((project, index) => (
                <motion.article
                  key={project.slug}
                  layout
                  className={`archive-card${view === "deck" ? " is-tilt" : ""}${index === 0 && view === "plates" ? " is-featured" : ""}`}
                >
                  <Link to={`/portfolio/${project.slug}`} className="archive-card-link">
                    <div className="archive-card-media">
                      <img
                        src={project.images[0]}
                        alt={`${project.title} visualization`}
                        loading="lazy"
                      />
                      <span className="exhibit-badge mono-tag">
                        {project.code} / {project.category}
                      </span>
                      <span className="exhibit-open" aria-hidden="true">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <div className="archive-card-body">
                      <div className="exhibit-meta-row">
                        <span className="mono-tag">{project.scale}</span>
                        <span className="mono-tag">{project.elevation}</span>
                        <span className="mono-tag">{project.images.length} plates</span>
                      </div>
                      <h2>{project.title}</h2>
                      <p>{project.description}</p>
                      <span className="exhibit-cta">
                        Open case study <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
