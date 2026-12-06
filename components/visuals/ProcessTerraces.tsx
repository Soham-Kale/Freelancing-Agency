"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The Process section's Hairline figure: five terraces, one per step, that answer the pointer.
 * Drawn by the hairline-create skill (figures/terraces.js) and loaded on the client only.
 * It walks one lap of its tour the first time it scrolls into view, so touch screens see it answer too.
 */
export function ProcessTerraces() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState("rest");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let disposed = false;
    let cleanup = () => {};

    import("./hairline/terraces").then(({ HL, figure }) => {
      if (disposed) return;
      HL.inject(document);
      const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
      let text: string | null = null;
      const readOut = {
        get textContent() { return text; },
        set textContent(v: string | null) { text = v ?? ""; setRead(text); },
      };
      const handle = figure.mount({ stage, svg, read: readOut }, figure.range[1]);

      // One lap of the tour on first sight, then it waits for a hand.
      let lap: { stop: () => void } | null = null;
      const stops = figure.tour ?? HL.LAP;
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          lap = HL.tour(stage, stops, (i) => {
            if (i === stops.length - 1) { lap?.stop(); lap = null; }
          });
        },
        { threshold: 0.6 },
      );
      io.observe(stage);

      cleanup = () => { io.disconnect(); lap?.stop(); handle.destroy(); svg.remove(); };
    });

    return () => { disposed = true; cleanup(); };
  }, []);

  const step = read === "rest" ? null : read.split(" ");

  return (
    <figure className="hairline-brand mx-auto w-full max-w-[26rem]">
      <div
        ref={stageRef}
        data-hairline="terraces"
        role="img"
        aria-label="Five terraces climbing a hillside, one for each step from Discover to Grow. Point at one to build the climb up to it."
      />
      <figcaption aria-hidden className="mt-1 text-center text-[14px] leading-5 text-secondary">
        {step ? (
          <>
            Step {step[0]}: <span className="font-semibold capitalize text-primary">{step[1]}</span>
          </>
        ) : (
          "Point at a terrace to build the climb up to it"
        )}
      </figcaption>
    </figure>
  );
}
