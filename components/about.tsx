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
    <section className="section-space" id="about">
      <div className="container-shell about-grid">
        <div>
          <p className="eyebrow">Education & credentials</p>
          <h2>University of Tennessee, Knoxville</h2>
          <p>Haslam College of Business</p>
          <p className="degree-copy">
            B.S. in Business Administration · Business Analytics major · International Business collateral · Expected May 2027
          </p>
        </div>

        <dl className="education-facts">
          <div>
            <dt>GPA</dt>
            <dd>3.5 cumulative · 4.0 in-major</dd>
          </div>
          <div>
            <dt>Study abroad</dt>
            <dd>John Cabot University · Rome, Italy · Spring 2026</dd>
          </div>
          <div>
            <dt>Certification</dt>
            <dd>Bloomberg Finance Fundamentals · November 2025</dd>
          </div>
          <div>
            <dt>Volunteer Impact Academy</dt>
            <dd>Scholarship recipient since August 2023. Completed 85+ service hours, including MLK Jr. Days of Service and the Catalyst Program.</dd>
          </div>
          <div>
            <dt>Pi Kappa Phi Fraternity</dt>
            <dd>Member since August 2023. Helped organize chapter events and volunteered on community service projects.</dd>
          </div>
        </dl>

        <div className="skills-ledger">
          <p className="eyebrow">Technical skills</p>
          {skills.map((skill) => (
            <div key={skill.label}>
              <strong>{skill.label}</strong>
              <span>{skill.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
