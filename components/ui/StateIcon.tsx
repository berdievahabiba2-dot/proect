export type StateGroup = "backlog" | "unstarted" | "started" | "review" | "completed" | "cancelled";

type Props = {
  group: StateGroup;
  size?: number;
};

export default function StateIcon({ group, size = 16 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      {group === "backlog" && <circle cx="8" cy="8" r="6" fill="none" stroke="#a3a7b5" strokeWidth="1.7" strokeDasharray="2.6 2.2" />}
      {group === "unstarted" && <circle cx="8" cy="8" r="6" fill="none" stroke="#6b7084" strokeWidth="1.7" />}
      {group === "started" && (
        <>
          <circle cx="8" cy="8" r="6" fill="none" stroke="#e39a3b" strokeWidth="1.7" />
          <path d="M8 4.2a3.8 3.8 0 0 1 0 7.6z" fill="#e39a3b" />
        </>
      )}
      {group === "review" && (
        <>
          <circle cx="8" cy="8" r="6" fill="none" stroke="#9183d6" strokeWidth="1.7" />
          <path d="M8 4.2a3.8 3.8 0 1 1-3.8 3.8H8z" fill="#9183d6" />
        </>
      )}
      {group === "completed" && (
        <>
          <circle cx="8" cy="8" r="7" fill="#4fa37a" />
          <path d="m5 8.2 2 2 4-4.2" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {group === "cancelled" && (
        <>
          <circle cx="8" cy="8" r="7" fill="#d0646b" />
          <path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function StatePill({ group, label }: { group: StateGroup; label: string }) {
  return (
    <span className="inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white px-2.5 text-[13px] font-medium text-slate-700">
      <StateIcon group={group} size={14} />
      {label}
    </span>
  );
}