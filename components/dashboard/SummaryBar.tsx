const stats = [
  { label: "Open issues", value: 42, note: "of 128", dot: "bg-brand-400", noteColor: "text-slate-500" },
  { label: "In progress", value: 24, note: "6 in review", dot: "bg-mist-400", noteColor: "text-slate-500" },
  { label: "Done this week", value: 12, note: "86 in total", dot: "bg-sage-500", noteColor: "text-slate-500" },
  { label: "Overdue", value: 5, note: "needs a look", dot: "bg-clay-500", noteColor: "text-clay-700" },
];

export default function SummaryBar() {
  return (
    <section aria-label="Summary" className="card grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
      {stats.map((stat, index) => (
        <div key={stat.label} className={`px-[22px] py-[18px] ${index < stats.length - 1 ? "border-r border-slate-100" : ""}`}>
          <p className="flex items-center gap-2 text-[13px] text-slate-600">
            <span className={`h-2 w-2 rounded-full ${stat.dot}`} />
            {stat.label}
          </p>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-[34px] leading-none font-semibold">{stat.value}</span>
            <span className={`text-[13px] ${stat.noteColor}`}>{stat.note}</span>
          </p>
        </div>
      ))}
    </section>
  );
}