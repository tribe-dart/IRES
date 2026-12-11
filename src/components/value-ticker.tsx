"use client";
import { useState } from "react";

const values = [
  "Engineered rammed earth",
  "Solar power",
  "Your own water",
  "Biodigester sanitation",
  "Design & interiors",
  "Flexible finance",
];

export function ValueTicker() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="value-ticker">
      <span className="value-ticker-label">One team. Complete living.</span>
      <div
        className="value-ticker-window"
        tabIndex={0}
        aria-label="Included services"
      >
        <div
          className="value-ticker-track"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[0, 1].map((copy) => (
            <div
              className="value-ticker-group"
              key={copy}
              aria-hidden={copy === 1}
            >
              {values.map((value) => (
                <span key={value}>
                  <i aria-hidden="true" />
                  {value}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="ticker-toggle"
        aria-label={paused ? "Play ticker" : "Pause ticker"}
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
