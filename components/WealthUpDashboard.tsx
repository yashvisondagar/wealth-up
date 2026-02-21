import ScoreGauge from "./ScoreGauge";
import ScoreBreakdown from "./ScoreBreakdown";
import FinancialIndependenceCard from "./FinancialIndependenceCard";
import Step1Card from "./Step1Card";
import Step2Card from "./Step2Card";
import Step3Card from "./Step3Card";

export default function WealthUpDashboard() {
  return (
    <div className="min-h-screen" style={{ background: "#e8eef6" }}>
      {/* ── Header ── */}
      <header
        className="text-center"
        style={{
          background: "#e8eef6",
          borderBottom: "1px solid #f0f0f0",
          padding: "13px 0",
        }}
      >
        {/* <span
          className="font-semibold text-gray-700"
          style={{ fontSize: 20, letterSpacing: "-0.3px" }}
        >
          wealthup
        </span> */}
        <img
          src="/logo.png"
          alt="WealthUp Logo"
          className="mx-auto"
          style={{
            width: 120,
            height: "auto",
            filter:
              "invert(40%) sepia(80%) saturate(400%) hue-rotate(190deg) brightness(90%)",
          }}
        />
      </header>

      {/* ── Page Content ── */}
      <main
        className="flex flex-col"
        style={{
          maxWidth: 880,
          margin: "0 auto",
          padding: "24px 16px",
          gap: 18,
        }}
      >
        {/* ── Greeting Row ── */}
        <div className="fade1 flex items-start justify-between flex-wrap gap-[10px]">
          <div>
            <h1 className="font-bold text-gray-900" style={{ fontSize: 20 }}>
              Good Morning, <span className="font-extrabold">Ankit!</span>
            </h1>
            <p className="text-gray-500 mt-[3px]" style={{ fontSize: 13 }}>
              At <strong>28</strong>, your income is strong, but your wealth
              efficiency is lagging.
            </p>
          </div>
          <div
            className="flex items-center gap-[5px] font-semibold"
            style={{
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              borderRadius: 999,
              padding: "6px 14px",
              fontSize: 11.5,
              color: "#15803d",
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Verified Analysis
          </div>
        </div>

        {/* ── Score Panel ── */}
        <div
          className="fade2 rounded-2xl"
          style={{
            background: "#fff",
            border: "1px solid #efefef",
            padding: "22px 24px",
            boxShadow: "0 1px 8px rgba(0,0,0,0.05)",
          }}
        >
          <div className="flex flex-wrap gap-7 items-start">
            {/* Left – Gauge */}
            <div
              className="flex items-center justify-center"
              style={{ minWidth: 210 }}
            >
              <ScoreGauge score={43} />
            </div>

            {/* Vertical Divider */}
            <div
              className="self-stretch"
              style={{ width: 1, background: "#f3f4f6", minHeight: 1 }}
            />

            {/* Right – FI card + Score breakdown */}
            <div className="flex-1" style={{ minWidth: 260 }}>
              <FinancialIndependenceCard />
              <ScoreBreakdown />
            </div>
          </div>
        </div>

        {/* ── Roadmap Panel ── */}
        <div
          className="fade3 rounded-2xl"
          style={{
            background: "#fff",
            border: "1px solid #efefef",
            padding: "22px 24px",
            boxShadow: "0 1px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h2
            className="font-bold text-gray-900 mb-4"
            style={{ fontSize: 14.5 }}
          >
            Your personalized roadmap to{" "}
            <span className="text-blue-600">70+ WealthUp score</span>
          </h2>

          {/* 3-column grid, collapses on mobile */}
          <div
            className="grid gap-[14px]"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              alignItems: "stretch",
            }}
          >
            <Step1Card />
            <Step2Card />
            <Step3Card />
          </div>
        </div>
      </main>
    </div>
  );
}
