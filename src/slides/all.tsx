import React from "react";
import { Slide } from "./_chrome";

// 1 — TITLE
export const Slide01 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">A workshop</div>
    <div className="flex-1 flex flex-col justify-center max-w-[1280px]">
      <h1 className="font-serif font-light text-[112px] leading-[0.95] tracking-[-0.035em] ink-text">
        How Smart Operators<br />
        <span className="italic font-light">Actually Use AI</span>
      </h1>
      <p className="mt-10 font-serif italic text-[34px] text-ink-soft tracking-tight">
        Thinking with AI, not through it.
      </p>
    </div>
    <div className="flex items-baseline gap-6 marginalia">
      <span>Sherlie Chelladurai</span>
      <span className="opacity-40">·</span>
      <span>120 minutes</span>
    </div>
  </Slide>
);

// 2 — COLD OPEN
export const Slide02 = (p: { n: number; total: number }) => {
  const sections = [
    "Executive Summary",
    "Market Opportunity",
    "Competitive Landscape",
    "Product Strategy",
    "Success Metrics",
    "Roadmap & Milestones",
  ];
  const notes = [
    "Why this market?",
    "Where's the evidence?",
    "Three competitors? Really?",
    "This is a wishlist.",
    "Define \u201Csuccess.\u201D",
    "Sounds like every PRD.",
  ];
  return (
    <Slide n={p.n} total={p.total}>
      <div className="marginalia mb-6">Cold open</div>
      <div className="grid grid-cols-2 gap-10 flex-1">
        {/* Polished PRD */}
        <div className="bg-white/70 border border-rule p-8 shadow-[0_1px_0_hsl(var(--rule))]">
          <div className="marginalia text-[10px] mb-4">Product Requirements · v3</div>
          <div className="font-serif text-[20px] font-medium mb-5 leading-tight">
            Customer Support: AI Agent
          </div>
          {sections.map((s, i) => (
            <div key={i} className="mb-4">
              <div className="font-sans text-[13px] uppercase tracking-[0.14em] font-semibold mb-1.5">
                {s}
              </div>
              <div className="space-y-1">
                <div className="h-[5px] bg-ink/15 w-full" />
                <div className="h-[5px] bg-ink/15 w-[92%]" />
                <div className="h-[5px] bg-ink/15 w-[78%]" />
              </div>
            </div>
          ))}
        </div>
        {/* Marked up */}
        <div className="bg-white/70 border border-rule p-8 relative">
          <div className="marginalia text-[10px] mb-4">Same doc · marked by exec</div>
          <div className="font-serif text-[20px] font-medium mb-5 leading-tight">
            Customer Support: AI Agent
          </div>
          {sections.map((s, i) => (
            <div key={i} className="mb-4 relative">
              <div className="font-sans text-[13px] uppercase tracking-[0.14em] font-semibold mb-1.5 relative inline-block">
                {s}
                <span className="absolute left-0 right-0 top-1/2 h-[1.5px] bg-[hsl(var(--accent))]" />
              </div>
              <div className="space-y-1">
                <div className="h-[5px] bg-ink/15 w-full" />
                <div className="h-[5px] bg-ink/15 w-[92%]" />
              </div>
              <div className="absolute -right-2 top-0 font-hand text-[20px] text-[hsl(var(--accent))] rotate-[-2deg] max-w-[180px] text-right leading-tight">
                {notes[i]}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-10 font-serif italic text-[30px] leading-snug max-w-[1280px]">
        Same weekend. Same prompt session. The output got prettier. The thinking didn't.
      </p>
    </Slide>
  );
};

// 3 — LOOP
const HandNode: React.FC<{ n: number; label: string; caption: string }> = ({ n, label, caption }) => (
  <div className="flex flex-col items-center w-[230px]">
    <svg width="120" height="120" viewBox="0 0 120 120" className="mb-3">
      <path
        d="M60,8 C90,10 112,32 110,62 C108,92 84,112 58,110 C30,108 10,86 10,58 C10,28 32,8 60,8 Z"
        fill="none"
        stroke="hsl(var(--ink))"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fontFamily="Fraunces"
        fontSize="48"
        fontStyle="italic"
        fill="hsl(var(--accent))"
      >
        {n}
      </text>
    </svg>
    <div className="font-serif text-[22px] tracking-tight font-medium">{label}</div>
    <div className="font-sans text-[13px] text-ink-soft mt-1 text-center italic leading-snug px-2">
      {caption}
    </div>
  </div>
);
const HandArrow = () => (
  <svg width="100" height="40" viewBox="0 0 100 40" className="mt-[44px]">
    <path
      d="M4,22 C28,12 56,30 88,18"
      fill="none"
      stroke="hsl(var(--ink))"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path d="M78,12 L92,18 L82,28" fill="none" stroke="hsl(var(--ink))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Slide03 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">The thesis</div>
    <p className="font-serif italic text-[44px] leading-tight mt-6 max-w-[1180px] tracking-tight">
      AI gives us cheap coherence. <br />Our job is to recover reality.
    </p>
    <div className="flex-1 flex items-center justify-center">
      <div className="flex items-start">
        <HandNode n={1} label="Frame" caption="What problem am I solving?" />
        <HandArrow />
        <HandNode n={2} label="Generate" caption="Raw material, declared mode" />
        <HandArrow />
        <HandNode n={3} label="Synthesise" caption="Cluster · critique · memo" />
        <HandArrow />
        <HandNode n={4} label="Reframe" caption="What should I have asked?" />
      </div>
    </div>
    <p className="font-sans text-[18px] text-ink-soft max-w-[900px]">
      Most operators do step 2. The compound advantage is in 1, 3, 4.
    </p>
  </Slide>
);

// 4 — CUT RULES
export const Slide04 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">A note on time</div>
    <h2 className="font-serif text-[72px] leading-[1.02] tracking-tight mt-4 max-w-[1100px]">
      What I won't cut.<br />
      <span className="italic font-light">What I will.</span>
    </h2>
    <p className="font-serif italic text-[24px] text-ink-soft mt-6 max-w-[900px]">
      Transparency about time, said out loud.
    </p>
    <div className="grid grid-cols-2 gap-16 mt-16 max-w-[1280px]">
      <div>
        <div className="marginalia mb-5">Protected</div>
        <ul className="space-y-5 font-serif text-[26px] leading-snug">
          <li className="flex justify-between border-b border-rule pb-3"><span>Live demo</span><span className="text-ink-soft tabular-nums">35 min</span></li>
          <li className="flex justify-between border-b border-rule pb-3"><span>Hands-on group work</span><span className="text-ink-soft tabular-nums">42 min</span></li>
          <li className="flex justify-between border-b border-rule pb-3"><span>Share-back</span><span className="text-ink-soft tabular-nums">10 min</span></li>
        </ul>
      </div>
      <div>
        <div className="marginalia mb-5">Cut in this order</div>
        <ol className="space-y-5 font-serif text-[26px] leading-snug">
          <li className="flex gap-5 border-b border-rule pb-3"><span className="accent-text italic">1.</span><span>Q&A buffer</span></li>
          <li className="flex gap-5 border-b border-rule pb-3"><span className="accent-text italic">2.</span><span>Re-frame discussion</span></li>
          <li className="flex gap-5 border-b border-rule pb-3"><span className="accent-text italic">3.</span><span>Opening story</span></li>
        </ol>
      </div>
    </div>
  </Slide>
);

// 5 — MIDSCALECO
const Stat: React.FC<{ big: string; label: string }> = ({ big, label }) => (
  <div>
    <div className="display-num text-[88px] accent-text">{big}</div>
    <div className="marginalia mt-2">{label}</div>
  </div>
);

export const Slide05 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">The scenario</div>
    <h2 className="font-serif text-[84px] leading-none tracking-tight mt-4">MidScaleCo</h2>
    <p className="font-serif italic text-[30px] text-ink-soft mt-4 max-w-[1100px]">
      Build or buy an AI customer support agent?
    </p>
    <div className="flex-1 grid grid-cols-5 gap-8 items-center mt-10">
      <Stat big="$40M" label="ARR" />
      <Stat big="25" label="Support team" />
      <Stat big="75K" label="Tickets / yr · +30% YoY" />
      <Stat big="30%" label="Cost-cut mandate" />
      <Stat big="18" label="Months" />
    </div>
    <p className="font-serif italic text-[24px] leading-snug max-w-[1200px] border-l-2 border-[hsl(var(--accent))] pl-6">
      It's Monday, 11 AM. You spent the weekend prompting AI: Intercom Fin, Ada, Decagon.
      You have a pile of 14 outputs. You present at 12:30 PM.
    </p>
  </Slide>
);

// 6 — FRAME
export const Slide06 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total} section="1. Frame">
    <div className="marginalia">— 1. Frame</div>
    <h2 className="font-serif text-[72px] leading-[1.02] tracking-tight mt-4 max-w-[1300px]">
      Write the sentence<br />
      <span className="italic font-light">before you prompt.</span>
    </h2>
    <div className="flex-1 flex items-center">
      <div className="font-serif text-[34px] leading-[1.7] max-w-[1280px]">
        <div className="mb-3">
          I'm working on <span className="inline-block border-b border-ink/40 align-baseline w-[480px] mx-2" />,
        </div>
        <div className="mb-3">
          because I need to find out <span className="inline-block border-b border-ink/40 align-baseline w-[380px] mx-2" />,
        </div>
        <div>
          so I can decide / do <span className="inline-block border-b border-ink/40 align-baseline w-[440px] mx-2" />.
        </div>
      </div>
    </div>
    <p className="font-serif italic text-[24px] text-ink-soft border-l-2 border-[hsl(var(--accent))] pl-6 max-w-[1100px]">
      If you can't finish the third line, don't prompt. You're not ready.
    </p>
  </Slide>
);

// 7 — SEVEN QUESTION TYPES
const QCard: React.FC<{ n: number; title: string; body: string }> = ({ n, title, body }) => (
  <div className="border-t border-ink pt-4">
    <div className="flex items-baseline gap-3 mb-2">
      <span className="font-serif italic text-[22px] accent-text">{n}</span>
      <span className="font-serif text-[22px] font-medium leading-tight">{title}</span>
    </div>
    <p className="font-sans text-[14px] text-ink-soft leading-snug">{body}</p>
  </div>
);
export const Slide07 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">Sharpening the question</div>
    <h2 className="font-serif text-[56px] leading-[1.05] tracking-tight mt-3 max-w-[1280px]">
      Sharpen the question with<br />these seven angles.
    </h2>
    <p className="font-serif italic text-[22px] text-ink-soft mt-4 max-w-[1100px]">
      Stuck on the middle line of the sentence? Run your topic through each.
    </p>
    <div className="grid grid-cols-4 gap-x-10 gap-y-7 mt-10">
      <QCard n={1} title="What / Where / When / Why / How" body="The base layer. Surface facts and mechanisms." />
      <QCard n={2} title="History" body="How did it originate? What came before?" />
      <QCard n={3} title="System fit" body="What does this add or disrupt in our org?" />
      <QCard n={4} title="Composition" body="What are the parts? What does each serve?" />
      <QCard n={5} title="Inversion" body="What if it didn't exist? We did nothing?" />
      <QCard n={6} title="What-if" body="Speculative bounds. Volume doubles? Halves?" />
      <QCard n={7} title="So-what" body="Why does this actually matter beyond the obvious?" />
    </div>
  </Slide>
);

// 8 — TWO MODES
const ModeCol: React.FC<{ kicker: string; title: string; rows: [string, string][]; }> = ({ kicker, title, rows }) => (
  <div>
    <div className="marginalia mb-3">{kicker}</div>
    <h3 className="font-serif text-[40px] leading-tight tracking-tight mb-6">{title}</h3>
    <dl className="space-y-3">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[140px_1fr] gap-4 border-t border-rule pt-3">
          <dt className="marginalia mt-1">{k}</dt>
          <dd className="font-sans text-[16px] text-ink-soft leading-snug">{v}</dd>
        </div>
      ))}
    </dl>
  </div>
);
export const Slide08 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total} section="2. Generate">
    <div className="marginalia">— 2. Generate</div>
    <h2 className="font-serif text-[64px] leading-[1.02] tracking-tight mt-3 max-w-[1300px]">
      Declare your mode<br /><span className="italic font-light">before you prompt.</span>
    </h2>
    <div className="grid grid-cols-2 gap-16 mt-12 flex-1">
      <ModeCol
        kicker="Mode A"
        title="Fast / Throwaway"
        rows={[
          ["Effort", "5 min. Won't read carefully."],
          ["Goal", "Orient. Test if AI has anything."],
          ["Output", "Discarded."],
          ["Use when", "Scouting, sanity check, early scope."],
        ]}
      />
      <ModeCol
        kicker="Mode B"
        title="Slow / Analytical"
        rows={[
          ["Effort", "Structured prompt with full context."],
          ["Goal", "Produce a piece you'll critique seriously."],
          ["Output", "Kept · critiqued · integrated."],
          ["Use when", "Decision-grade work. Exec exposure."],
        ]}
      />
    </div>
    <p className="font-serif italic text-[22px] text-ink-soft border-l-2 border-[hsl(var(--accent))] pl-6 max-w-[1200px]">
      The mistake: analytical-mode effort on throwaway questions. Throwaway prompts on decision-grade work.
    </p>
  </Slide>
);

// 9 — THE PILE
const pileLabels = [
  "Market overview", "Intercom Fin", "Ada", "Decagon", "Decagon follow-up", "Build cost", "Buy cost",
  "Time to value", "Hallucination risk", "Vendor lock-in", "Analyst quote", "ROI math", "Stakeholders", "AI summary",
];
export const Slide09 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total} section="3. Synthesise">
    <div className="marginalia">— 3. Synthesise</div>
    <h2 className="font-serif text-[64px] leading-[1.02] tracking-tight mt-3 max-w-[1300px]">
      14 outputs. One weekend.<br /><span className="italic font-light">Now what?</span>
    </h2>
    <div className="flex-1 flex items-center">
      <div className="grid grid-cols-7 gap-4 w-full">
        {pileLabels.map((label, i) => (
          <div
            key={i}
            className="border border-ink/70 bg-white/40 px-3 py-4 h-[120px] flex flex-col justify-between"
            style={{ transform: `rotate(${(i % 3 - 1) * 0.6}deg)` }}
          >
            <div className="font-serif italic text-[22px] accent-text">{i + 1}</div>
            <div className="font-sans text-[12px] leading-tight text-ink">{label}</div>
          </div>
        ))}
      </div>
    </div>
    <p className="font-serif italic text-[26px] mt-4">
      Cluster. Critique. Memo. <span className="text-ink-soft">In that order.</span>
    </p>
  </Slide>
);

// 10 — BALONEY DETECTION
const Tool: React.FC<{ n: number; title: string; body: string }> = ({ n, title, body }) => (
  <div className="border-t border-ink pt-4">
    <div className="flex items-baseline gap-3 mb-2">
      <span className="font-serif italic text-[24px] accent-text">{n}</span>
      <span className="font-serif text-[24px] font-medium tracking-tight">{title}</span>
    </div>
    <p className="font-sans text-[14px] text-ink-soft leading-snug">{body}</p>
  </div>
);
export const Slide10 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">A field kit</div>
    <h2 className="font-serif text-[72px] leading-none tracking-tight mt-3">Baloney Detection</h2>
    <p className="font-serif italic text-[24px] text-ink-soft mt-4 max-w-[1100px]">
      Six tools. Five minutes. Run on any AI output you'd act on.
    </p>
    <div className="grid grid-cols-3 gap-x-12 gap-y-8 mt-10 flex-1">
      <Tool n={1} title="Cross-check" body="Does this survive contact with a second source? Confident citations without links are suspect." />
      <Tool n={2} title="Multiple hypotheses" body="Ask the AI to argue against itself. What's the strongest counter-case?" />
      <Tool n={3} title="Internal consistency" body="Where do your pile's outputs disagree? That's where real research begins." />
      <Tool n={4} title="Falsifiability" body="What evidence would change my conclusion? Write it BEFORE you read further." />
      <Tool n={5} title="Every link in the chain" body="If the recommendation depends on five claims, all five must hold. Find the weakest." />
      <Tool n={6} title="Suspect agreement" body="When AI agrees with what you already thought, raise the bar. It's trained to be agreeable." />
    </div>
  </Slide>
);

// 11 — REFRAME
export const Slide11 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total} section="4. Reframe">
    <div className="marginalia">— 4. Reframe</div>
    <h2 className="font-serif text-[64px] leading-[1.02] tracking-tight mt-3 max-w-[1300px]">
      The move <span className="italic font-light">90% of AI users</span> skip.
    </h2>
    <div className="flex-1 flex items-center justify-center">
      <p className="font-serif italic text-[64px] leading-[1.1] tracking-tight text-center max-w-[1280px]">
        “What question should I<br />have been asking <span className="accent-text">at the start?”</span>
      </p>
    </div>
    <p className="font-serif text-[24px] text-ink-soft max-w-[1100px] border-l-2 border-[hsl(var(--accent))] pl-6">
      If your answer is the same as your original question, you didn't synthesise. You summarised.
    </p>
  </Slide>
);

// 12 — HANDS-ON SETUP
const Phase: React.FC<{ n: number; name: string; mins: string; items: string[] }> = ({ n, name, mins, items }) => (
  <div className="border border-ink p-7 bg-white/30 flex flex-col">
    <div className="flex items-baseline justify-between mb-4">
      <div className="marginalia">Phase {n}</div>
      <div className="font-serif italic accent-text text-[22px] tabular-nums">{mins}</div>
    </div>
    <h3 className="font-serif text-[34px] tracking-tight mb-4">{name}</h3>
    <ul className="space-y-2 font-sans text-[15px] text-ink-soft leading-snug">
      {items.map((i) => <li key={i}>· {i}</li>)}
    </ul>
  </div>
);
export const Slide12 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">Hands-on</div>
    <h2 className="font-serif text-[64px] leading-[1.02] tracking-tight mt-3 max-w-[1300px]">
      Same pile. <span className="italic font-light">Your decision.</span>
    </h2>
    <p className="font-serif italic text-[22px] text-ink-soft mt-4 max-w-[1100px]">
      Groups of 3. 28 minutes. You're the PM. You present at 12:30 PM.
    </p>
    <div className="grid grid-cols-3 gap-6 mt-10 flex-1">
      <Phase n={1} name="Cluster" mins="8 min" items={["Theme the pile your way", "3–5 named clusters", "One-line summary each"]} />
      <Phase n={2} name="Critique" mins="14 min" items={["Find 3 weak claims", "1 internal contradiction", "1 fabricated claim", "Write your falsifiability test"]} />
      <Phase n={3} name="Decide + Reframe" mins="6 min" items={["Build or buy: 1 sentence", "The better question you wish you'd asked"]} />
    </div>
    <p className="font-serif italic text-[20px] text-ink-soft mt-6">
      Bell at 8 min · bell at 22 min · final bell at 28 min.
      At 14 min I'll ask: <span className="not-italic">what evidence would change your mind?</span>
    </p>
  </Slide>
);

// 13 — LIVE TIMER
export const Slide13 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total} dark>
    <div className="marginalia" style={{ color: "hsl(var(--paper-deep))" }}>Live</div>
    <div className="flex-1 grid grid-cols-2 items-center gap-10">
      <div className="flex items-end">
        <div className="display-num text-[520px] leading-none" style={{ color: "hsl(var(--paper))" }}>28</div>
      </div>
      <div className="space-y-6">
        <div className="marginalia" style={{ color: "hsl(var(--paper-deep))", opacity: 0.7 }}>Minutes</div>
        <p className="font-serif text-[44px] leading-[1.1]" style={{ color: "hsl(var(--paper))" }}>Groups of 3.</p>
        <p className="font-serif text-[44px] leading-[1.1]" style={{ color: "hsl(var(--paper))" }}>Same pile.</p>
        <p className="font-serif italic text-[44px] leading-[1.1] accent-text">You present at 12:30 PM.</p>
      </div>
    </div>
    <div className="border-t pt-5 flex justify-between font-sans text-[16px] tracking-[0.12em] uppercase"
      style={{ color: "hsl(var(--paper-deep))", borderColor: "hsl(var(--paper-deep) / 0.25)" }}>
      <span>Cluster · 8 min</span>
      <span>Critique · 14 min</span>
      <span>Decide + Reframe · 6 min</span>
    </div>
  </Slide>
);

// 14 — SHARE BACK
const Prompt: React.FC<{ n: number; body: string }> = ({ n, body }) => (
  <div className="border-t border-ink pt-5">
    <div className="font-serif italic text-[34px] accent-text mb-3">{n}.</div>
    <p className="font-serif text-[26px] leading-snug">{body}</p>
  </div>
);
export const Slide14 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">Back to the room</div>
    <h2 className="font-serif text-[80px] leading-none tracking-tight mt-3">Share back.</h2>
    <p className="font-serif italic text-[26px] text-ink-soft mt-5 max-w-[1100px]">
      90 seconds per group. I'll catch the patterns on the wall.
    </p>
    <div className="grid grid-cols-3 gap-12 mt-14 flex-1">
      <Prompt n={1} body="Your build-or-buy decision in one sentence." />
      <Prompt n={2} body="The better question you wish you'd asked from the start." />
      <Prompt n={3} body="Which Baloney Detection move caught something you'd have missed?" />
    </div>
  </Slide>
);

// 15 — CLOSING
export const Slide15 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total} dark>
    <div className="marginalia" style={{ color: "hsl(var(--paper-deep))" }}>To close</div>
    <div className="flex-1 flex flex-col justify-center max-w-[1300px]">
      <h2 className="font-serif text-[96px] leading-[1.02] tracking-tight" style={{ color: "hsl(var(--paper))" }}>
        AI is not a thinking partner
      </h2>
      <h2 className="font-serif italic text-[96px] leading-[1.02] tracking-tight accent-text">
        if you don't bring thinking.
      </h2>
      <p className="font-serif text-[28px] mt-10 max-w-[1100px]" style={{ color: "hsl(var(--paper-deep))" }}>
        AI gives us cheap coherence. <span className="italic">You still have to earn clarity.</span>
      </p>
    </div>
    <div className="marginalia" style={{ color: "hsl(var(--paper-deep))", opacity: 0.6 }}>
      The four moves on those walls? That's the compound advantage.
    </div>
  </Slide>
);

// 16 — RESOURCES
export const Slide16 = (p: { n: number; total: number }) => (
  <Slide n={p.n} total={p.total}>
    <div className="marginalia">Take-aways</div>
    <h2 className="font-serif text-[72px] leading-[1.02] tracking-tight mt-3 max-w-[1100px]">
      What you walk out with.
    </h2>
    <p className="font-serif italic text-[24px] text-ink-soft mt-4 max-w-[1100px]">
      Plus a follow-up email tonight with everything in digital form.
    </p>
    <div className="grid grid-cols-[1.4fr_1fr] gap-16 mt-12 flex-1">
      <div className="space-y-7">
        {[
          ["The 5-card pack", "Loop · Frame · Modes · Baloney · Reframe"],
          ["The pile, in editable form", "Try this on a real decision your team is working on"],
          ["One-page summary", "The loop, the rules, the closing question"],
          ["Office hours, 30 min", "If you have a real pile to walk through"],
        ].map(([t, d]) => (
          <div key={t} className="flex gap-5 border-t border-rule pt-4">
            <span className="mt-3 w-2 h-2 rounded-full bg-[hsl(var(--accent))] shrink-0" />
            <div>
              <div className="font-serif text-[26px] tracking-tight">{t}</div>
              <div className="font-sans text-[15px] text-ink-soft mt-1">{d}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-l-[3px] border-[hsl(var(--accent))] pl-8 flex flex-col justify-center bg-paper-deep/40 py-10 pr-8">
        <div className="marginalia accent-text mb-4">One ask</div>
        <p className="font-serif text-[34px] leading-tight tracking-tight">
          Do the reframe once<br /><span className="italic">this week.</span>
        </p>
        <p className="font-sans text-[16px] text-ink-soft mt-5 leading-snug">
          On any AI session. Email me what you found. I read every one.
        </p>
      </div>
    </div>
  </Slide>
);
