"use client";

import { useEffect } from "react";

const LETTERS = ["T", "E", "L", "L", "U"] as const;
export function TelluBrandPreloader() {
  useEffect(() => {
    if (document.documentElement.dataset.telluIntro === "loading") {
      document.dispatchEvent(new Event("tellu:intro-ready"));
    }
  }, []);

  return (
    <div className="tellu-intro" role="status" aria-label="Memuat TELLU">
      <div className="tellu-intro-surface" aria-hidden="true">
        <div className="tellu-intro-emblem" />
        <div className="tellu-intro-wordmark">
          {LETTERS.map((letter, index) => <span key={index}>{letter}</span>)}
        </div>
        <div className="tellu-intro-track">
          <div className="tellu-intro-progress">
            <div className="tellu-intro-fill" />
          </div>
        </div>
      </div>
    </div>
  );
}
