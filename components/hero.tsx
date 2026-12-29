import Image from "next/image";

import { FitText } from "@/components/fit-text";
import { RidgelineField } from "@/components/ridgeline-field";
import { Spark } from "@/components/spark";
import { Ticker } from "@/components/ticker";
import { assetPath } from "@/lib/asset-path";
import { profile } from "@/lib/content";

const tapeA = [
  "Business analytics",
  "SQL",
  "Python",
  "Power Apps",
  "Dataverse",
  "60,000+ records",
  "1,000+ venues",
  "Nightly sync",
  "Cloudflare Workers",
  "Claude API",
];

const tapeB = [
  "University of Tennessee",
  "Haslam College of Business",
  "Class of 2027",
  "In-major GPA 4.0",
  profile.coordinates,
  "Automation",
  "Predictive modeling",
  "Applied AI",
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-field">
        <RidgelineField />
        <span className="field-tag field-tag-tl label">Fig. 01 — generative ridgeline</span>
        <span className="field-tag field-tag-tr label">{profile.coordinates}</span>
        <span className="field-tag field-tag-br label hidden md:block">Move the cursor to disturb the data</span>
      </div>

      <Ticker items={tapeA} />

      <h1 className="hero-title">
        <span className="sr-only">James Mills Paquin — analytics and automation</span>
        <span aria-hidden="true" className="hero-title-wide">
          <FitText>
            Analytics
            <Spark />
            Automation
          </FitText>
        </span>
        <span aria-hidden="true" className="hero-title-stack">
          <FitText>Analytics</FitText>
          <FitText>Automation</FitText>
        </span>
      </h1>

      <Ticker duration={84} items={tapeB} reverse />

      <div className="hero-grid">
        <figure className="hero-portrait">
          <Image
            alt="James Mills Paquin wearing a navy suit"
            height={1463}
            priority
            sizes="(max-width: 40rem) 100vw, 26vw"
            src={assetPath("/assets/james-mills-paquin-headshot.jpg")}
            width={951}
          />
          <figcaption className="label">
            <span>{profile.name}</span>
            <span>{profile.location}</span>
          </figcaption>
        </figure>

        <div className="hero-intro">
          <p className="label">Business Analytics · University of Tennessee · May 2027</p>
          <p className="hero-lede">
            I connect <em>AI and data</em> to the tools teams already use.
          </p>
          <p className="hero-body">
            I’m {profile.name}, a Business Analytics student pursuing a career in AI solutions
            architecture. I’ve built systems that turn live sports schedules into sales call lists
            and help city staff draft policies with citations they can check.
          </p>
        </div>

        <div className="hero-actions">
          <a className="block-link" href="#work">
            <span className="label">01 / Index</span>
            <strong>
              Selected work <span aria-hidden="true" className="arrow arrow-down">↓</span>
            </strong>
          </a>
          <a className="block-link" download href={assetPath(profile.resume)}>
            <span className="label">02 / PDF</span>
            <strong>
              Résumé <span aria-hidden="true" className="arrow arrow-out">↗</span>
            </strong>
          </a>
        </div>
      </div>
    </section>
  );
}
