import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06, Slide07, Slide08,
  Slide09, Slide10, Slide11, Slide12, Slide13, Slide14, Slide15, Slide16,
} from "../slides/all";
import { NOTES, TITLES } from "../slides/meta";

const SLIDES = [
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06, Slide07, Slide08,
  Slide09, Slide10, Slide11, Slide12, Slide13, Slide14, Slide15, Slide16,
];
const TOTAL = SLIDES.length;

function useScale() {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const update = () => {
      const sx = window.innerWidth / 1600;
      const sy = window.innerHeight / 900;
      setScale(Math.min(sx, sy) * 0.94);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

const Stage: React.FC<{ index: number }> = ({ index }) => {
  const scale = useScale();
  const Comp = SLIDES[index];
  return (
    <div className="stage">
      <div style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}>
        <Comp n={index + 1} total={TOTAL} />
      </div>
    </div>
  );
};

const Overview: React.FC<{ onPick: (i: number) => void; current: number }> = ({ onPick, current }) => (
  <div className="fixed inset-0 z-40 bg-paper overflow-auto p-10">
    <div className="flex items-baseline justify-between mb-8">
      <h2 className="font-serif text-[36px] tracking-tight">Overview</h2>
      <div className="marginalia">Press <span className="ink-text">esc</span> to return · click a slide</div>
    </div>
    <div className="grid grid-cols-4 gap-6">
      {SLIDES.map((Comp, i) => (
        <button
          key={i}
          onClick={() => onPick(i)}
          className={`relative text-left border ${i === current ? "border-[hsl(var(--accent))]" : "border-rule"} bg-paper-deep/40 overflow-hidden group`}
          style={{ aspectRatio: "16/9" }}
        >
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{ transform: "scale(0.215)", width: 1600, height: 900, pointerEvents: "none" }}
          >
            <Comp n={i + 1} total={TOTAL} />
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between px-3 py-2 bg-paper/90 backdrop-blur-sm border-t border-rule">
            <span className="marginalia">{String(i + 1).padStart(2, "0")} · {TITLES[i + 1]}</span>
          </div>
        </button>
      ))}
    </div>
  </div>
);

const Notes: React.FC<{ index: number }> = ({ index }) => (
  <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-rule bg-paper-deep/95 backdrop-blur px-8 py-5">
    <div className="flex items-baseline gap-6 max-w-[1200px] mx-auto">
      <div className="marginalia shrink-0 mt-1">Notes · {String(index + 1).padStart(2, "0")}</div>
      <p className="font-serif italic text-[18px] leading-snug">{NOTES[index + 1]}</p>
    </div>
  </div>
);

const Hint: React.FC = () => (
  <div className="fixed bottom-4 right-6 z-20 marginalia opacity-70 pointer-events-none no-print">
    ← →  navigate · esc overview · s notes · p print
  </div>
);

const PrintStack = () => (
  <div className="print-stack hidden">
    {SLIDES.map((Comp, i) => (
      <Comp key={i} n={i + 1} total={TOTAL} />
    ))}
  </div>
);

const Deck = () => {
  const [index, setIndex] = useState(0);
  const [overview, setOverview] = useState(false);
  const [notes, setNotes] = useState(false);
  const ref = useRef(index);
  ref.current = index;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        setOverview(false);
        setIndex((i) => Math.min(i + 1, TOTAL - 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setOverview(false);
        setIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Escape") {
        setOverview((o) => !o);
      } else if (e.key === "s" || e.key === "S") {
        setNotes((n) => !n);
      } else if (e.key === "p" || e.key === "P") {
        if (!(e.metaKey || e.ctrlKey)) {
          e.preventDefault();
          window.print();
        }
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(TOTAL - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Stage index={index} key={index} />
      {!overview && <Hint />}
      {notes && !overview && <Notes index={index} />}
      {overview && (
        <Overview
          current={index}
          onPick={(i) => {
            setIndex(i);
            setOverview(false);
          }}
        />
      )}
      <PrintStack />
    </>
  );
};

export default Deck;
