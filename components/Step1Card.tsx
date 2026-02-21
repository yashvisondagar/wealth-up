"use client";

import { useState } from "react";

const AMOUNTS = [500, 1000, 5000, 6000];

function FundChip({
  name,
  sub,
  initials,
  bg,
}: {
  name: string;
  sub: string;
  initials: string;
  bg: string;
}) {
  return (
    <div
      className="flex items-center gap-[7px] flex-1 min-w-0 rounded-[10px]"
      style={{
        background: "#f9fafb",
        border: "1px solid #f3f4f6",
        padding: "7px 9px",
      }}
    >
      <div
        className="flex-shrink-0 flex items-center justify-center rounded-full text-white font-extrabold"
        style={{
          width: 26,
          height: 26,
          background: bg,
          fontSize: 9.5,
        }}
      >
        {initials}
      </div>
      <div className="min-w-0">
        <p className="text-[10.5px] font-semibold text-gray-700 truncate">
          {name}
        </p>
        <p className="text-[10px] font-bold text-green-600">{sub}</p>
      </div>
    </div>
  );
}

export default function Step1Card() {
  const [selected, setSelected] = useState(500);

  return (
    <div
      className="flex flex-col h-full rounded-[14px]"
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        padding: 18,
        boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
      }}
    >
      {/* Label */}
      <p
        className="font-bold uppercase tracking-[0.05em] text-red-500 mb-[6px]"
        style={{ fontSize: 10 }}
      >
        Step 1: Critical
      </p>

      {/* Title */}
      <p className="text-[13.5px] font-bold text-gray-900 mb-[6px]">
        Build your safety net (Emergency fund)
      </p>

      {/* Description */}
      <p className="text-[11px] text-gray-500 leading-[1.6] mb-[12px]">
        Ankit, avoid a potential 2-year setback. Build your emergency fund to be
        risk-free within the next 6 months.
      </p>

      {/* Saving amount selector */}
      <p className="text-[11px] text-gray-500 mb-[7px]">
        I can commit to saving{" "}
        <strong className="text-gray-900">₹{selected.toLocaleString()}</strong>{" "}
        monthly
      </p>
      <div className="flex flex-wrap gap-[6px] mb-[13px]">
        {AMOUNTS.map((amt) => (
          <button
            key={amt}
            onClick={() => setSelected(amt)}
            className={`rounded-lg text-[11.5px] font-medium transition-all px-[11px] py-[5px] ${
              selected === amt
                ? "bg-blue-50 text-blue-600 border border-blue-400"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400"
            }`}
          >
            ₹{amt.toLocaleString()}
          </button>
        ))}
        <input
          type="number"
          placeholder="₹ Enter amount"
          className="border border-gray-200 rounded-lg px-2 py-[5px] text-[11.5px] text-gray-400 w-[100px] outline-none focus:border-blue-300"
        />
      </div>

      {/* Fund recommendations */}
      <p className="text-[11px] font-semibold text-gray-700 mb-[7px]">
        Recommended Funds (Top performers)
      </p>
      <div className="flex gap-[6px] items-center mb-[16px]">
        <FundChip
          name="HDFC Mid-Cap Fund"
          sub="26.6% DY1"
          initials="H"
          bg="#1d4ed8"
        />
        <FundChip
          name="Bandhan Small Ca..."
          sub="32.0%"
          initials="B"
          bg="#f97316"
        />
        <button
          className="w-[26px] h-[26px] flex-shrink-0 rounded-full flex items-center justify-center text-gray-500 text-[16px]"
          style={{ background: "#f3f4f6" }}
        >
          ›
        </button>
      </div>

      {/* CTA */}
      <div className="mt-auto">
        <button
          className="w-full flex items-center justify-center gap-2 rounded-[10px] py-3 text-[13px] font-bold text-white transition-opacity hover:opacity-90"
          style={{
            background: "linear-gradient(135deg, #1e40af, #1e3a8a)",
          }}
        >
          Start Investing Today
          <span
            className="text-[10px] font-bold rounded-full px-2 py-0.5"
            style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}
          >
            +20 pts
          </span>
        </button>
        <p className="text-center text-[10.5px] text-gray-400 mt-2">
          ⚡ Express setup: Complete in under 3 minutes
        </p>
      </div>
    </div>
  );
}
