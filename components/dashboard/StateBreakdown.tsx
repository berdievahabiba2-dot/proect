import StateIcon, { StateGroup } from "@/components/ui/StateIcon";

const states: { group: StateGroup; name: string; count: number; bar: string }[] = [
  { group: "backlog", name: "Backlog", count: 18, bar: "bg-slate-300" },
  { group: "unstarted", name: "Todo", count: 22, bar: "bg-mist-400" },
  { group: "started", name: "In progress", count: 24, bar: "bg-brand-300" },
  { group: "completed", name: "Done", count: 56, bar: "bg-sage-300" },
  { group: "cancelled", name: "Cancelled", count: 8, bar: "bg-clay-300" },
];

export default function StateBreakdown() {
  return (
    <section className="card px-5 py-[18px]">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[15px] font-semibold">By state</h2>
        <span className="text-[13px] text-slate-500">128 issues</span>
      </div>

      <div className="my-3.5 flex h-2 gap-0.5 overflow-hidden rounded">
        {states.map((state) => (
          <span key={state.group} className={state.bar} style={{ flex: `${state.count} 1 0` }} />
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-[9px] text-[13px]">
        {states.map((state) => (
          <li key={state.group} className="flex items-center gap-2">
            <StateIcon group={state.group} size={14} />
            <span className="flex-1 text-slate-700">{state.name}</span>
            <span className="font-semibold">{state.count}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}