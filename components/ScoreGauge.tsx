"use client";

import { useEffect, useState } from "react";

interface ScoreGaugeProps {
  score?: number;
}

export default function ScoreGauge({ score = 43 }: ScoreGaugeProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 250);
    return () => clearTimeout(t);
  }, []);

  const R = 68,
    CX = 95,
    CY = 84;
  const arc = Math.PI * R;
  const offset = arc * (1 - (ready ? score / 100 : 0));

  return (
    <div className="relative inline-block select-none">
      {/* Tooltip */}
      <div
        className="absolute top-0 right-[-8px] z-10 rounded-lg px-[10px] py-[6px] text-[10.5px] leading-[1.5] whitespace-nowrap shadow-sm"
        style={{
          background: "#fffbeb",
          border: "1.5px solid #fcd34d",
          color: "#78350f",
        }}
      >
        You need <strong className="text-orange-500">+27 points</strong> to
        <br />
        reach a <strong>good score of 70</strong>
      </div>

      {/* SVG Gauge */}
      <svg
        viewBox="0 0 190 96"
        width="190"
        height="96"
        className="block mt-[34px]"
      >
        <defs>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="48%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        {/* Track */}
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          stroke="url(#arcGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={arc}
          strokeDashoffset={offset}
          className="gauge-arc"
        />
      </svg>

      {/* Score label */}
      <div className="text-center mt-[-38px]">
        <div
          className="font-extrabold leading-none"
          style={{ fontSize: 46, color: "#f97316" }}
        >
          {score}
        </div>
        <div className="text-[12.5px] font-semibold text-gray-700 mt-[5px]">
          Current WealthUp Score
        </div>
        <div className="text-[11px] text-gray-400 mt-[3px]">
          Better than 46% of peers
        </div>
      </div>
    </div>
  );
}
