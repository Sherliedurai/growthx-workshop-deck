import React from "react";

export const PageMark: React.FC<{ n: number; total: number; section?: string }> = ({ n, total, section }) => (
  <div className="absolute bottom-8 left-16 right-16 flex items-end justify-between no-print-only">
    <div className="marginalia">{section ?? "How Smart Operators Actually Use AI"}</div>
    <div className="marginalia tabular-nums">
      {String(n).padStart(2, "0")} / {String(total).padStart(2, "0")}
    </div>
  </div>
);

export const SectionTag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="marginalia mb-10">— {children}</div>
);

export const Slide: React.FC<{
  children: React.ReactNode;
  dark?: boolean;
  n: number;
  total: number;
  section?: string;
  bare?: boolean;
}> = ({ children, dark, n, total, section, bare }) => (
  <div className={`slide ${dark ? "dark" : ""}`}>
    <div className="absolute inset-0 px-16 py-14 flex flex-col">{children}</div>
    {!bare && <PageMark n={n} total={total} section={section} />}
  </div>
);
