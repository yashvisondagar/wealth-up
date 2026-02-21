import LockMessage from "./LockMessage";

export default function Step3Card() {
  return (
    <div
      className="flex flex-col h-full rounded-[14px]"
      style={{
        background: "#f9fafb",
        border: "1px solid #f3f4f6",
        padding: 18,
      }}
    >
      <p className="text-[10px] text-gray-400 font-medium mb-[6px]">Step 3</p>

      <p className="text-[13.5px] font-bold text-gray-700 mb-[6px]">
        Maximize growth
      </p>

      <p className="text-[11px] text-gray-400 leading-[1.6] flex-1">
        Accelerate your financial future by reviewing advanced growth options,
        retirement planning, and tax-efficient investment vehicles.
      </p>

      <div className="mt-4">
        <button
          disabled
          className="w-full flex items-center justify-center gap-2 rounded-[10px] py-[11px] text-[13px] font-semibold cursor-not-allowed"
          style={{
            background: "#d1d5db",
            color: "#6b7280",
          }}
        >
          Analyse your Mutual Funds
          <span
            className="text-[10px] font-bold rounded-full px-2 py-0.5"
            style={{ background: "#e5e7eb", color: "#9ca3af" }}
          >
            +8 pts
          </span>
        </button>
        <LockMessage />
      </div>
    </div>
  );
}
