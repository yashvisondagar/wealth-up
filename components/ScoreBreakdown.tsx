"use client";

import { useEffect, useState } from "react";

const SCORES = [
  { label: "Emergency Funds", val: 15, max: 20 },
  { label: "Liquidity", val: 11, max: 20 },
  { label: "Investments", val: 18, max: 20 },
  { label: "Health Insurance", val: 20, max: 20 },
  { label: "Life Insurance", val: 7, max: 20 },
  { label: "Savings", val: 16, max: 20 },
];

// Each bar uses a red→orange→green gradient — same as reference
function Bar({ val, max }: { val: number; max: number }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW((val / max) * 100), 500);
    return () => clearTimeout(t);
  }, [val, max]);

  const gradId = `bar-${val}-${max}`;

  return (
    <div
      style={{
        height: 6,
        background: "#e5e7eb",
        borderRadius: 99,
        marginTop: 5,
        overflow: "hidden",
      }}
    >
      <svg
        width={`${w}%`}
        height="6"
        style={{ display: "block", transition: "width 1s ease 0.4s" }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <rect width="100%" height="6" fill={`url(#${gradId})`} rx="3" />
      </svg>
    </div>
  );
}

export default function ScoreBreakdown() {
  return (
    <div style={{ marginTop: 20 }}>
      <p
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: "#374151",
          marginBottom: 12,
        }}
      >
        Your score breakdown
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px 28px",
        }}
      >
        {SCORES.map((s) => (
          <div key={s.label}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 11, color: "#6b7280" }}>{s.label}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>
                {s.val} / {s.max}
              </span>
            </div>
            <Bar val={s.val} max={s.max} />
          </div>
        ))}
      </div>
    </div>
  );
}
