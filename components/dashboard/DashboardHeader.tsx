import Icon from "@/components/ui/Icon";

export default function DashboardHeader() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className="text-[13px] text-slate-500">Thursday, 26 November</p>
        <h1 className="mt-1.5 font-display text-4xl leading-tight font-semibold tracking-tight">Good evening, Fotima</h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">Seven issues are waiting for you. Three of them are due this week.</p>
      </div>
      <div className="flex gap-2">
        <button type="button" className="btn btn-secondary">
          <Icon name="folder" size={16} />
          New project
        </button>
        <button type="button" className="btn btn-primary">
          <Icon name="plus" size={16} />
          New issue
        </button>
      </div>
    </div>
  );
}