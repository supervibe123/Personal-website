import { ArrowUpRight, LockKeyhole } from "lucide-react";

import { FitText } from "@/components/fit-text";
import { LogoBrandsShowcase } from "@/components/logo-brands-showcase";
import { WorldCupScene } from "@/components/world-cup-scene";
import { logoBrandsCase, profile } from "@/lib/content";

// Bar heights are typographic composition, not data; the chart says so.
const bars = [
  { letter: "W", label: "Apps", height: 0.72 },
  { letter: "O", label: "Automation", height: 0.9 },
  { letter: "R", label: "Data", height: 0.64 },
  { letter: "K", label: "AI", height: 1 },
];

const axisTicks = [100, 75, 50, 25, 0];

function BarWordmark() {
  return (
    <div aria-hidden="true" className="bars ink-panel dot-grid">
      <div className="bars-head">
        <span className="label">Fig. 02 — Work, set as a bar chart</span>
        <span className="label">Scale: decorative</span>
      </div>
      <div className="bars-chart">
        <div className="bars-axis label">
          {axisTicks.map((tick) => (
            <span key={tick} style={{ bottom: `${tick}%` }}>
              {tick}
            </span>
          ))}
        </div>
        <div className="bars-plot">
          {bars.map((bar, index) => (
            <div className="bar-col" key={bar.letter}>
              <div className="bar-track">
                <div className="bar" style={{ "--h": bar.height } as React.CSSProperties}>
                  <span className="bar-letter">{bar.letter}</span>
                  <span className="bar-value label">0{index + 1}</span>
                </div>
              </div>
              <span className="bar-label label">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <section id="work">
      <div className="section-bar">
        <span className="label">02</span>
        <h2 className="label">Selected work</h2>
        <span className="label">04 entries</span>
      </div>

      <BarWordmark />

      <article className="feature-case">
        <header className="case-head">
          <div className="case-meta">
            <p className="label">
              Case 01
              <br />
              {logoBrandsCase.company}
            </p>
            <p className="label">
              {logoBrandsCase.role}
              <br />
              {logoBrandsCase.period}
            </p>
          </div>
          <h3 className="case-title">
            <FitText>EventFlow</FitText>
          </h3>
        </header>

        <div className="case-intro cell-grid">
          <div>
            <p className="lede">A location-based sales prospecting app for upcoming sports events.</p>
          </div>
          <div>
            <p className="body-copy">
              Sales reps needed a faster way to find customer accounts near upcoming games. I built
              EventFlow in Microsoft Power Apps so reps can select games across five leagues (MLB,
              NBA, NFL, NHL, and NCAA) and generate call lists for nearby prospects.
            </p>
            <p className="label">{logoBrandsCase.technologies.join(" · ")}</p>
          </div>
        </div>

        <ol aria-label="EventFlow data pipeline" className="pipeline cell-grid">
          {logoBrandsCase.pipeline.map((stage, index) => (
            <li key={stage.label}>
              <span className="label">
                0{index + 1} / {stage.label}
              </span>
              <strong>{stage.title}</strong>
              <span className="label">{stage.tools}</span>
            </li>
          ))}
        </ol>

        <div aria-label="EventFlow system scale" className="metrics cell-grid" role="list">
          <div className="metric" role="listitem">
            <strong>60,000+</strong>
            <p>customer, event, and rep-activity records in Dataverse</p>
          </div>
          <div className="metric" role="listitem">
            <strong>1,000+</strong>
            <p>venue locations connected to the workflow</p>
          </div>
          <div className="metric" role="listitem">
            <strong>Nightly</strong>
            <p>ESPN REST API imports through Make.com and Power Automate, replacing manual entry</p>
          </div>
          <div aria-hidden="true" className="hatch" />
        </div>

        <LogoBrandsShowcase />

        <dl className="case-notes cell-grid">
          <div>
            <dt className="label">Owned</dt>
            <dd className="body-copy">
              Data structure, schedule automation, Power Apps interface, ESPN API integration, and
              adoption reporting.
            </dd>
          </div>
          <div>
            <dt className="label">Outcome</dt>
            <dd className="body-copy">
              Built-in analytics were designed to track rep adoption and outreach volume. I
              presented the finished platform and an expansion roadmap to sales leadership.
            </dd>
          </div>
        </dl>
      </article>

      <article className="project reveal" id="arsenal">
        <div className="project-index">
          <span className="label">№ 02</span>
          <span className="label">Founder</span>
        </div>
        <div className="project-title">
          <h3>Steadhall</h3>
          <p className="label">July 2026 – present</p>
        </div>
        <div className="project-body">
          <p className="body-copy">
            Steadhall builds records and continuity software for city and county offices. I built an
            OpenAI drafting workflow with state-source citations and human review, shipped a
            Claude-powered assistant, and am pursuing municipal pilots to test demand for paid
            software.
          </p>
          <p className="label">TypeScript · React · Cloudflare Workers · D1</p>
          <a className="project-link" href="https://steadhall.us" rel="noreferrer" target="_blank">
            <span className="label">Explore Steadhall</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </article>

      <article className="project reveal">
        <div className="project-index">
          <span className="label">№ 03</span>
          <span className="label">Personal</span>
        </div>
        <div className="project-title">
          <h3>Jarvis</h3>
          <p className="label">Active prototype</p>
        </div>
        <div className="project-body">
          <p className="body-copy">
            A local Windows assistant that combines voice input, desktop control, calendar tools,
            and phone access. Built in Python with Whisper, Edge TTS, Flask, SQLite, OpenRouter,
            and a configurable desktop interface.
          </p>
          <p className="label">Python · Whisper · Edge TTS · Flask · SQLite</p>
          <a className="project-link" href={`mailto:${profile.email}?subject=Jarvis%20demo`}>
            <LockKeyhole aria-hidden="true" />
            <span className="label">Private build · Demo on request</span>
          </a>
        </div>
      </article>

      <article className="project reveal">
        <div className="project-index">
          <span className="label">№ 04</span>
          <span className="label">Concept</span>
        </div>
        <div className="project-title">
          <h3>World Cup 2026 Forecast</h3>
          <p className="label">Interface concept · June 2026</p>
        </div>
        <div className="project-body">
          <p className="body-copy">
            An interface concept for comparing match forecasts, model confidence, and scenario
            changes in one focused workspace.
          </p>
          <p className="label">Data visualization · Product design</p>
        </div>
      </article>

      <WorldCupScene />
    </section>
  );
}
