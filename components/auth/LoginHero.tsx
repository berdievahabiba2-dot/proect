import Avatar from "@/components/ui/Avatar";
import StateIcon from "@/components/ui/StateIcon";

export default function LoginHero() {
  return (
    <section className="flex flex-[1_1_520px] flex-col justify-between gap-12 bg-mist-100 px-[72px] py-14">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-brand-400" />
        <span className="font-display text-2xl font-semibold tracking-tight">TaskFlow</span>
      </div>

      <div className="flex flex-wrap items-end gap-14">
        <div className="max-w-[560px] flex-[1_1_420px]">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-brand-600">Task management for small teams</p>
          <h2 className="mt-3.5 font-display text-[56px] leading-[1.05] font-semibold tracking-tight">
            Plan the week.
            <br />
            Ship the work.
          </h2>
          <p className="mt-[18px] text-[17px] leading-relaxed text-mist-800">
            Workspaces, projects, issues, cycles and modules — kept in one quiet place, so the team always knows what comes next.
          </p>
        </div>

        <div aria-hidden="true" className="flex-[0_1_380px] rounded-[10px] border border-mist-200 bg-white">
          <p className="border-b border-mist-100 px-4 py-3 text-xs font-semibold text-mist-600">This week · Website Redesign</p>
          <div className="flex items-center gap-2.5 px-4 py-[11px] text-sm">
            <StateIcon group="completed" size={15} />
            <span className="w-[52px] text-xs text-slate-500">WEB-40</span>
            <span className="flex-1 text-slate-500 line-through">New navigation bar</span>
          </div>
          <div className="flex items-center gap-2.5 bg-brand-50 px-4 py-[11px] text-sm">
            <StateIcon group="started" size={15} />
            <span className="w-[52px] text-xs text-slate-500">WEB-42</span>
            <span className="flex-1 font-semibold">Redesign onboarding flow</span>
            <Avatar code="FR" size={24} />
          </div>
          <div className="flex items-center gap-2.5 px-4 py-[11px] text-sm">
            <StateIcon group="unstarted" size={15} />
            <span className="w-[52px] text-xs text-slate-500">WEB-49</span>
            <span className="flex-1">Onboarding analytics events</span>
            <Avatar code="RN" size={24} />
          </div>
        </div>
      </div>

      <p className="text-[13px] text-mist-600">© 2026 TaskFlow</p>
    </section>
  );
}