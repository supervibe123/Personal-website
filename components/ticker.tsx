import { Fragment } from "react";

type TickerProps = {
  items: string[];
  reverse?: boolean;
  duration?: number;
};

/** A decorative data tape. The run is rendered twice so the loop is seamless. */
export function Ticker({ items, reverse = false, duration = 70 }: TickerProps) {
  const run = (
    <div className="ticker-run">
      {items.map((item, index) => (
        <Fragment key={`${item}-${index}`}>
          <span>{item}</span>
          <span>{"/".repeat(14)}</span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="ticker"
      data-reverse={reverse ? "" : undefined}
      style={{ "--ticker-duration": `${duration}s` } as React.CSSProperties}
    >
      <span className="ticker-cap">▶</span>
      <div className="ticker-window">
        <div className="ticker-track">
          {run}
          {run}
        </div>
      </div>
      <span className="ticker-cap">◀</span>
    </div>
  );
}
