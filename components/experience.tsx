import { Spark } from "@/components/spark";
import { additionalExperience, internships, type Experience as Role } from "@/lib/content";

function LedgerRow({ item, index, compact = false }: { item: Role; index: number; compact?: boolean }) {
  return (
    <article className={`ledger-row reveal${compact ? " ledger-compact" : ""}`}>
      <span className="label">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h3>{item.company}</h3>
        <p className="label label-group">
          {item.role}
          <br />
          {item.location}
        </p>
      </div>
      <p className="ledger-summary">{item.summary}</p>
      <p className="ledger-period label">{item.period}</p>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience">
      <div className="section-bar">
        <span className="label">03</span>
        <h2 className="label">Experience</h2>
        <span className="label">Four internships</span>
      </div>

      <div aria-hidden="true" className="marquee-word">
        <div className="marquee-word-track">
          {Array.from({ length: 4 }, (_, index) => (
            <span key={index}>
              Experience
              <Spark />
            </span>
          ))}
        </div>
      </div>

      <div>
        {internships.map((item, index) => (
          <LedgerRow index={index} item={item} key={item.company} />
        ))}
      </div>

      <p className="band">Additional experience</p>
      <div>
        {additionalExperience.map((item, index) => (
          <LedgerRow compact index={internships.length + index} item={item} key={item.company} />
        ))}
      </div>
    </section>
  );
}
