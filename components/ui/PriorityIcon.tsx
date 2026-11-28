export type Priority = "urgent" | "high" | "medium" | "low" | "none";

const names = {
  urgent: "Urgent",
  high: "High",
  medium: "Medium",
  low: "Low",
  none: "No priority",
};

const colors = {
  urgent: "#c9415a",
  high: "#e08a3c",
  medium: "#c9a227",
  low: "#6a9fd8",
  none: "#a3a7b5",
};

const filled = {
  urgent: 3,
  high: 3,
  medium: 2,
  low: 1,
  none: 0,
};

export default function PriorityIcon({ level }: { level: Priority }) {
  if (level === "urgent") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <rect x="1" y="1" width="14" height="14" rx="4" fill={colors.urgent} />
        <path d="M8 4.5v4.2M8 11.3v.2" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (level === "none") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <path d="M3 8h2M7 8h2M11 8h2" stroke={colors.none} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <rect x="2" y="9" width="3" height="5" rx="1" fill={filled[level] >= 1 ? colors[level] : "#d6d0ca"} />
      <rect x="6.5" y="6" width="3" height="8" rx="1" fill={filled[level] >= 2 ? colors[level] : "#d6d0ca"} />
      <rect x="11" y="3" width="3" height="11" rx="1" fill={filled[level] >= 3 ? colors[level] : "#d6d0ca"} />
    </svg>
  );
}

export function PriorityLabel({ level }: { level: Priority }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] text-slate-700">
      <PriorityIcon level={level} />
      {names[level]}
    </span>
  );
}