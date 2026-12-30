import { Link } from "react-router-dom";
import { ArrowRight, Building2, Compass, Paintbrush, Trees } from "lucide-react";
import SiteShell from "../components/SiteShell";
import WordReveal from "../components/WordReveal";
import { PROCESS_STAGES } from "../data/projects";
import { image16, image17, image18, portraitImage } from "../assets/images";

const DISCIPLINES = [
  {
    icon: Building2,
    title: "Residential & Mixed-Use",
    detail: "Low-rise villas, G+2 apartments, and G+4 to G+5 urban corner buildings uniting retail storefronts with quiet living bays.",
  },
  {
    icon: Compass,
    title: "Sacred & Civic Landmarks",
    detail: "Sanctuary massing, stepped stone plinths, domed silhouettes, and carved elevation relief honoring tradition with contemporary poise.",
  },
  {
    icon: Paintbrush,
    title: "Hospitality & Retail Interiors",
    detail: "Acoustic timber slats, curved illuminated display islands, circulation studies, and bespoke surface murals crafted by hand.",
  },
  {
    icon: Trees,
    title: "Courtyard & Public Realm",
    detail: "Planted terraces, brick seating pockets, and laser-cut steel portal arches that extend architecture into the open air.",
  },
];

export default function About() {
  return (
    <SiteShell>
      <section className="subpage-hero" aria-labelledby="about-title">
        <div className="section-container">
          <div className="subpage-hero-grid">
            <div>
              <p className="eyebrow">Practice profile</p>
              <h1 id="about-title" className="subpage-title">
                Design rooted in <em>people and craft.</em>
              </h1>
            </div>
            <p className="body-measure">
              Hirut Habtewold is an independent architect working across residential, sacred,
              commercial interior, and public landscape projects, balancing structural clarity with
              hands-on material craft.
            </p>
          </div>
        </div>
      </section>

      <section className="approach-band">
        <div className="section-container approach-grid">
          <div className="approach-portrait-col">
            <figure className="draft-portrait-frame">
              <span className="draft-corner tl" aria-hidden="true" />
              <span className="draft-corner tr" aria-hidden="true" />
              <span className="draft-corner bl" aria-hidden="true" />
              <span className="draft-corner br" aria-hidden="true" />
              <img src={portraitImage} alt="Portrait of architect Hirut Habtewold" />
              <figcaption className="draft-portrait-cap">
                <strong>Hirut Habtewold</strong>
                <span className="mono-tag">Independent Architect</span>
              </figcaption>
            </figure>
          </div>

          <div className="approach-content-col">
            <p className="eyebrow">Manifesto</p>
            <WordReveal text="Every drawing is a promise to the people who will walk through the door, pause under the canopy, and share light inside a room." />

            <div className="discipline-list">
              {DISCIPLINES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="discipline-row">
                    <span className="discipline-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="studio-craft-band" aria-labelledby="craft-title">
        <div className="section-container">
          <div className="section-header-split">
            <div>
              <p className="eyebrow">Hands-on surface work</p>
              <h2 id="craft-title" className="section-title">
                Beyond the screen.
              </h2>
            </div>
            <p className="body-measure">
              Spatial work continues directly on site. Alongside architectural modeling and
              detailing, custom hand-painted murals bring human scale and texture to hospitality
              walls.
            </p>
          </div>

          <div className="craft-triptych">
            <figure className="craft-plate is-wide">
              <img src={image17} alt="Hirut painting a botanical coffee mural on an interior wall" loading="lazy" />
              <figcaption>
                <span className="mono-tag">CRAFT-01</span>
                <span>Botanical wall mural in progress</span>
              </figcaption>
            </figure>
            <figure className="craft-plate">
              <img src={image16} alt="Hirut painting a culinary wall mural" loading="lazy" />
              <figcaption>
                <span className="mono-tag">CRAFT-02</span>
                <span>Feature wall illustration</span>
              </figcaption>
            </figure>
            <figure className="craft-plate">
              <img src={image18} alt="Finished coffee mural above interior wainscoting" loading="lazy" />
              <figcaption>
                <span className="mono-tag">CRAFT-03</span>
                <span>Completed cafe mural finish</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="approach-band" aria-labelledby="method-title">
        <div className="section-container">
          <div className="section-header-split">
            <div>
              <p className="eyebrow">Working method</p>
              <h2 id="method-title" className="section-title">
                From first sketch to detail.
              </h2>
            </div>
            <Link to="/contact" className="btn btn-primary">
              <span>Discuss a brief</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="process-schedule" role="list">
            {PROCESS_STAGES.map((stage) => (
              <div key={stage.index} className="process-row" role="listitem">
                <span className="mono-tag process-idx">{stage.index}</span>
                <div className="process-main">
                  <h3>{stage.title}</h3>
                  <p>{stage.summary}</p>
                </div>
                <span className="mono-tag process-out">{stage.deliverable}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
