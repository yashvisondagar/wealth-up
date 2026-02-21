export default function FinancialIndependenceCard() {
  return (
    <div>
      <p className="text-[11.5px] text-gray-500 font-medium mb-[10px]">
        Financial independence age
      </p>

      {/* Bordered comparison box */}
      <div
        className="flex items-center rounded-xl"
        style={{
          border: "1px solid #e5e7eb",
          padding: "14px 20px",
          background: "#fafafa",
        }}
      >
        {/* Current Trajectory */}
        <div className="flex-1 text-center">
          <p className="text-[10.5px] text-gray-400 mb-[4px]">
            Current Trajectory
          </p>
          <p
            className="font-extrabold text-gray-800 leading-none"
            style={{ fontSize: 38 }}
          >
            65
          </p>
          <p
            className="text-gray-400 mt-[5px] leading-[1.45]"
            style={{ fontSize: 9.5 }}
          >
            Based on current savings
            <br />
            you have
          </p>
        </div>

        {/* Badge */}
        <div className="flex-shrink-0 px-[14px]">
          <span
            className="text-[10px] font-bold rounded-full whitespace-nowrap"
            style={{
              background: "#dcfce7",
              color: "#15803d",
              padding: "3px 10px",
            }}
          >
            ↓ 27 years sooner!
          </span>
        </div>

        {/* Your Potential */}
        <div className="flex-1 text-center">
          <p className="text-[10.5px] text-blue-500 font-semibold mb-[4px]">
            Your Potential
          </p>
          <p
            className="font-extrabold text-blue-600 leading-none"
            style={{ fontSize: 38 }}
          >
            38
          </p>
          <p
            className="text-gray-400 mt-[5px] leading-[1.45]"
            style={{ fontSize: 9.5 }}
          >
            By following our
            <br />
            personalized roadmap
          </p>
        </div>
      </div>
    </div>
  );
}
