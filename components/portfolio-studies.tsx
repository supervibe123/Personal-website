"use client";

import { useState } from "react";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { profile } from "@/lib/content";

function TicketExample() {
  const [seats, setSeats] = useState(2);
  const first = seats * 85 + 45;
  const second = seats * 95 + 10;
  return (
    <div className="work-figure ink-panel">
      <div className="work-plot">
        <label className="label" htmlFor="seats">Sample checkout · {seats} {seats === 1 ? "seat" : "seats"}</label>
        <input id="seats" type="range" min="1" max="6" value={seats}
          onChange={(event) => setSeats(event.currentTarget.valueAsNumber)} />
        <div className="plot-row"><span>A · $85 per seat + $45 fee</span><b>${first}</b></div>
        <div className="plot-row"><span>B · $95 per seat + $10 fee</span><b>${second}</b></div>
      </div>
      <div className="work-note" aria-live="polite">
        <strong>${Math.abs(first - second)} less</strong>
        <p className="body-copy">Offer {first < second ? "A" : "B"} costs less for this group.
          Change the seat count to see how a flat order fee changes the better deal.</p>
      </div>
    </div>
  );
}

function ForecastResults() {
  return (
    <figure className="work-figure ink-panel">
      <div className="work-plot dot-grid">
        <p className="label">Winner accuracy · Five rolling backtests</p>
        {[["Fourth Down", 72.2], ["Always pick home", 62.9]].map(([name, value]) => (
          <div key={name}>
            <div className="plot-row"><span>{name}</span><b>{value}%</b></div>
            <div className="accuracy-track"><div style={{ width: value + "%" }} /></div>
          </div>
        ))}
      </div>
      <figcaption className="work-note">
        <strong>+9.3 pts</strong>
        <p className="body-copy">Across five historical test periods, the model picked winners
          9.3 percentage points more often than the home-team baseline. Its average miss on
          the score margin was 13.5 points.</p>
      </figcaption>
    </figure>
  );
}

function CampaignResults() {
  return (
    <figure className="work-figure ink-panel">
      <div className="work-plot">
        <table className="campaign-table">
          <caption className="label">General Interest campaign · November 2026</caption>
          <thead>
            <tr className="label"><th scope="col">Metric</th><th scope="col">Nov 2–3</th><th scope="col">Nov 9–10</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Impressions</th><td>66</td><td>190</td></tr>
            <tr><th scope="row">Clicks</th><td>12</td><td>26</td></tr>
            <tr><th scope="row">Click rate</th><td>18.2%</td><td>13.7%</td></tr>
          </tbody>
        </table>
      </div>
      <figcaption className="work-note">
        <p className="label">What I recommended</p>
        <p className="body-copy">Clicks more than doubled as impressions grew, but the click rate fell.
          Both windows recorded zero conversions, and edits overlapped the second window.
          I recommended checking which searches drove clicks and testing whether successful
          form submissions registered.</p>
      </figcaption>
    </figure>
  );
}

const studies = [
  {
    id: "fourth-down",
    category: "Modeling",
    title: "Fourth Down",
    status: "College football forecasts · 2026",
    summary: "How much does a win tell you about a team when opponents vary so widely? I used 5,989 completed games to build and test a forecasting service. It adjusts for opponent strength, estimates win probabilities and grades forecasts against final scores.",
    tools: "Python · FastAPI · SQLAlchemy · Gradient boosting",
    exhibit: <ForecastResults />,
  },
  {
    id: "sorba",
    category: "Client",
    title: "SORBA",
    status: "Google Ad Grant · Fall 2026 class project",
    summary: "For the Southern Off-Road Bicycle Association, I matched searches for trails, riding programs and events to relevant pages. I paused 101 broad-match keywords and changed bidding goals to prioritize completed forms over form starts.",
    tools: "Google Ads · Google Analytics · Conversion tracking",
    exhibit: <CampaignResults />,
  },
  {
    id: "gatewatch",
    category: "Data",
    title: "Gatewatch",
    status: "Tennessee football · Ticket comparison",
    summary: "I built a ticket desk covering 55 games. Fans can compare checkout totals for seats together and track sale dates. A prototype buy-or-wait rule requires verified price histories from at least eight comparable games. Live pricing and forecast validation are pending.",
    tools: "Python · SQLite · JavaScript",
    exhibit: <TicketExample />,
  },
  {
    id: "rarely-home",
    category: "Web",
    title: "Rarely Home",
    status: "Apparel storefront · Live preview",
    summary: "I built a mobile storefront for a limited apparel release, from product selection and cart estimates to timed invitations. I tested signup, consent and checkout controls with simulated data and ran 21 browser tests across the shopping experience.",
    tools: "Astro · TypeScript · Cloudflare Workers · D1 · Playwright",
    action: (
      <a className="project-link" href="https://rarelyhome.studio" rel="noreferrer" target="_blank">
        <span className="label">Explore Rarely Home</span><ArrowUpRight aria-hidden="true" />
      </a>
    ),
  },
  {
    id: "scarlett",
    category: "AI",
    title: "Scarlett",
    status: "Home station & phone bridge",
    summary: "I packaged a Windows assistant that pairs a laptop with a TV and built a phone bridge that turns calls into follow-up reports. It checks carrier records for missed events and flags incomplete transcripts for review.",
    tools: "Node.js · WebView2 · Telnyx · OpenAI · Cloudflare Durable Objects",
    action: (
      <a className="project-link" href={`mailto:${profile.email}?subject=Scarlett%20demo`}>
        <LockKeyhole aria-hidden="true" /><span className="label">Request a demo</span>
      </a>
    ),
    exhibit: (
      <details className="call-example">
        <summary className="label">Follow a sample call</summary>
        <ol className="pipeline cell-grid">
          <li><span className="label">01 / Incoming call</span><strong>“Can we meet at three?”</strong><span className="label">Illustrative conversation</span></li>
          <li><span className="label">02 / Capture</span><strong>Check the transcript</strong><span className="label">Match speech and carrier events</span></li>
          <li><span className="label">03 / Briefing</span><strong>Confirm the new time</strong><span className="label">Follow-up pending</span></li>
        </ol>
      </details>
    ),
  },
];

export function PortfolioStudies() {
  return studies.map((study, index) => (
    <article key={study.id} id={study.id}>
      <div className="project reveal">
        <div className="project-index">
          <span className="label">№ 0{index + 3}</span>
          <span className="label">{study.category}</span>
        </div>
        <div className="project-title">
          <h3>{study.title}</h3>
          <p className="label">{study.status}</p>
        </div>
        <div className="project-body">
          <p className="body-copy">{study.summary}</p>
          <p className="label">{study.tools}</p>
          {study.action}
        </div>
      </div>
      {study.exhibit}
    </article>
  ));
}
