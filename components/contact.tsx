import { GridLens } from "@/components/grid-lens";
import { assetPath } from "@/lib/asset-path";
import { profile } from "@/lib/content";

const ringText = `${profile.email} · Say hello · ${profile.email} · Say hello · `;

export function Contact() {
  return (
    <footer id="contact">
      <div className="section-bar">
        <span className="label">05</span>
        <h2 className="label">Contact</h2>
        <span className="label">Email · LinkedIn</span>
      </div>

      <div className="contact-stage">
        <GridLens />
        <div className="contact-center">
          <p aria-hidden="true" className="contact-title">
            Let’s talk
          </p>
          <a aria-label={`Email ${profile.email}`} className="orb" href={`mailto:${profile.email}`}>
            <svg aria-hidden="true" className="orb-ring" viewBox="0 0 200 200">
              <defs>
                <path d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" id="orb-ring-path" />
              </defs>
              <text>
                <textPath href="#orb-ring-path" textLength="548">
                  {ringText}
                </textPath>
              </text>
            </svg>
            <span className="orb-label">Email</span>
          </a>
          <p className="contact-copy">
            I’m looking for AI solutions architect and solutions engineer roles. I want to work
            directly with customers to understand their workflows and build AI systems around them.
          </p>
        </div>
      </div>

      <div className="footer-row">
        <a aria-label="Back to top" className="footer-mark" href="#top">
          MP
        </a>
        <span className="label">© 2026 {profile.name}</span>
        <span className="label">
          {profile.location} · {profile.coordinates}
        </span>
        <a className="label" href={profile.linkedin} rel="noreferrer" target="_blank">
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a className="label" download href={assetPath(profile.resume)}>
          Résumé <span aria-hidden="true">↓</span>
        </a>
        <a className="label" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
