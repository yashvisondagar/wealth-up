export default function LockMessage() {
  return (
    <div className="flex items-center justify-center gap-1 text-[10.5px] text-gray-400 mt-2">
      <svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
      Complete step 1 (critical) to unlock
    </div>
  );
}
