import { ExternalLink, LockKeyhole } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { LogoBrandsShowcase } from "@/components/logo-brands-showcase";
import { WorldCupScene } from "@/components/world-cup-scene";

export function SelectedWork() {
  return (
    <section className="section-space" id="work">
      <div className="container-shell">
        <header className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Applications, automation, and data interfaces.</h2>
          <p>One internship case study and three recent product builds.</p>
        </header>

        <article className="feature-case">
          <div className="case-meta">
            <p className="eyebrow">LogoBrands · Digital Operations Internship · May–July 2026</p>
            <div className="case-title">
              <h3>EventFlow</h3>
              <p>A location-based sales prospecting app for upcoming sports events.</p>
            </div>
            <p>
              Sales reps needed a faster way to find customer accounts near upcoming games. I built
              EventFlow in Microsoft Power Apps so reps can select games across five leagues (MLB, NBA, NFL, NHL, and NCAA) and generate call lists for nearby prospects.
            </p>
          </div>

          <div className="metric-grid" role="list" aria-label="EventFlow system scale">
            <div role="listitem">
              <strong>60,000+</strong>
              <span>customer, event, and rep-activity records in Dataverse</span>
            </div>
            <div role="listitem">
              <strong>1,000+</strong>
              <span>venue locations connected to the workflow</span>
            </div>
            <div role="listitem">
              <strong>Nightly</strong>
              <span>ESPN REST API imports through Make.com and Power Automate, replacing manual entry</span>
            </div>
          </div>

          <LogoBrandsShowcase />

          <div className="case-contribution">
            <span>Owned</span>
            <p>
              Data structure, schedule automation, Power Apps interface, ESPN API integration, and
              adoption reporting.
            </p>
          </div>

          <div className="case-contribution case-outcome">
            <span>Outcome</span>
            <p>
              Built-in analytics were designed to track rep adoption and outreach volume. I
              presented the finished platform and an expansion roadmap to sales leadership.
            </p>
          </div>
        </article>

        <Separator />

        <div className="project-grid">
          <article className="project-copy arsenal-copy" id="arsenal">
            <div>
              <p className="eyebrow">Founder · July 2026 to present</p>
              <h3>Steadhall</h3>
            </div>
            <div className="arsenal-project-details">
              <p>
                Steadhall builds records and continuity software for city and county offices. I built an OpenAI drafting workflow with state-source citations and human review, shipped a Claude-powered assistant, and am pursuing municipal pilots to test demand for paid software.
              </p>
              <p className="project-meta">TypeScript · React · Cloudflare Workers · D1</p>
              <a
                className="project-note"
                href="https://steadhall.us"
                rel="noreferrer"
                target="_blank"
              >
                Explore Steadhall <ExternalLink aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="project-copy">
            <div>
              <p className="eyebrow">Personal project · Active prototype</p>
              <h3>Jarvis</h3>
            </div>
            <p>
              A local Windows assistant that combines voice input, desktop control, calendar tools,
              and phone access. Built in Python with Whisper, Edge TTS, Flask, SQLite, OpenRouter,
              and a configurable desktop interface.
            </p>
            <p className="project-meta">Python · Whisper · Edge TTS · Flask · SQLite</p>
            <a
              className="project-note"
              href="mailto:mills.paquin@gmail.com?subject=Jarvis%20demo"
            >
              <LockKeyhole aria-hidden="true" /> Private build · Demo available on request
            </a>
          </article>

          <article className="project-copy predictor-copy">
            <div>
              <p className="eyebrow">Interface concept · June 2026</p>
              <h3>World Cup 2026 Forecast Dashboard</h3>
            </div>
            <p>
              An interface concept for comparing match forecasts, model confidence, and scenario
              changes in one focused workspace.
            </p>
            <p className="project-meta">Data visualization · Product design</p>
          </article>
        </div>

        <WorldCupScene />
      </div>
    </section>
  );
}
