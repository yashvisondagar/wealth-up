import LockMessage from "./LockMessage";

export default function Step2Card() {
  return (
    <div
      className="flex flex-col h-full rounded-[14px]"
      style={{
        background: "#f9fafb",
        border: "1px solid #f3f4f6",
        padding: 18,
      }}
    >
      <p className="text-[10px] text-gray-400 font-medium mb-[6px]">Step 2</p>

      <p className="text-[13.5px] font-bold text-green-600 mb-[6px]">
        Optimize investments
      </p>

      <p className="text-[11px] text-gray-400 leading-[1.6] flex-1">
        Invest regularly to build long-term wealth. Explore diversified mutual
        funds and asset allocation strategies tailored to your risk profile.
      </p>

      <div className="mt-4">
        <button
          disabled
          className="w-full flex items-center justify-center gap-2 rounded-[10px] py-[11px] text-[13px] font-semibold cursor-not-allowed opacity-85"
          style={{
            background: "#fff",
            border: "1.5px solid #22c55e",
            color: "#16a34a",
          }}
        >
          Begin Investing
          <span
            className="text-[10px] font-bold rounded-full px-2 py-0.5"
            style={{ background: "#dcfce7", color: "#16a34a" }}
          >
            +12 pts
          </span>
        </button>
        <LockMessage />
      </div>
    </div>
  );
}
