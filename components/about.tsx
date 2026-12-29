const skills = [
  { label: "Analytics", value: "SQL, Microsoft Excel, RStudio, predictive modeling, market research, CoStar, Crexi" },
  { label: "Systems", value: "Requirements analysis, workflow design, data modeling, data validation, regression testing" },
  { label: "Development", value: "TypeScript, React, Node.js, Git, GitHub Actions (CI/CD), Playwright, Codex" },
  { label: "Cloudflare", value: "Workers, D1, Durable Objects, Workers AI, Access, Tunnel, DNS, Wrangler" },
  { label: "AI & agents", value: "OpenAI Responses API, Anthropic Claude API, GrokBot/OpenBot agent workflows, MCP tools" },
  { label: "Integrations", value: "Power Platform, Dataverse, Make.com, REST, JSON, OAuth 2.0, Telnyx WebSockets, webhooks" },
  { label: "Email delivery", value: "SMTP2GO, Resend, Cloudflare Email Routing, SPF, DKIM, DMARC" },
  { label: "Prototyping", value: "Cloudflare R2, Queues and Workflows, local LLMs with Ollama" },
];

export function About() {
  return (
    <section id="about">
      <div className="section-bar">
        <span className="label">04</span>
        <h2 className="label">Education &amp; credentials</h2>
        <span className="label">Knoxville, TN</span>
      </div>

      <div aria-hidden="true" className="horizon">
        <div className="horizon-floor" />
        <div className="horizon-tags">
          <span className="label">Fig. 03 — Horizon</span>
          <span className="label">Haslam College of Business</span>
        </div>
        <p className="horizon-type">
          <span className="small">Class of</span>
          <span className="big">2027</span>
        </p>
      </div>

      <div className="edu-grid cell-grid">
        <div className="edu-school">
          <span className="label">University</span>
          <h3>University of Tennessee, Knoxville</h3>
          <p>
            Haslam College of Business · B.S. in Business Administration · Business Analytics major
            · International Business collateral · Expected May 2027
          </p>
        </div>
        <div className="stat">
          <span className="label">GPA · In-major</span>
          <strong>
            4.0<small>/4</small>
          </strong>
        </div>
        <div className="stat">
          <span className="label">GPA · Cumulative</span>
          <strong>
            3.5<small>/4</small>
          </strong>
        </div>
        <div aria-hidden="true" className="hatch" />
        <div className="fact">
          <span className="label">Study abroad</span>
          <p>John Cabot University · Rome, Italy · Spring 2026</p>
        </div>
        <div className="fact">
          <span className="label">Certification</span>
          <p>Bloomberg Finance Fundamentals · November 2025</p>
        </div>
        <div className="fact">
          <span className="label">Volunteer Impact Academy</span>
          <p>
            Scholarship recipient since August 2023. Completed 85+ service hours, including MLK Jr.
            Days of Service and the Catalyst Program.
          </p>
        </div>
        <div className="fact">
          <span className="label">Pi Kappa Phi Fraternity</span>
          <p>
            Member since August 2023. Helped organize chapter events and volunteered on community
            service projects.
          </p>
        </div>
        <div aria-hidden="true" className="hatch" />
      </div>

      <p className="band">Technical skills</p>
      <div className="skills-grid cell-grid">
        {skills.map((skill, index) => (
          <div key={skill.label}>
            <span className="label">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{skill.label}</h3>
              <p className="mt-3">{skill.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
