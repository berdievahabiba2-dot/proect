import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { AvatarGroup, Person } from "@/components/ui/Avatar";
import { StatePill, StateGroup } from "@/components/ui/StateIcon";
import { PriorityLabel, Priority } from "@/components/ui/PriorityIcon";

const issues: { id: string; title: string; group: StateGroup; state: string; priority: Priority; due: string; dueColor: string; people: Person[] }[] = [
  { id: "WEB-42", title: "Redesign onboarding flow", group: "started", state: "In Progress", priority: "high", due: "Nov 28", dueColor: "text-slate-600", people: ["FR", "AK"] },
  { id: "MOB-08", title: "Push notifications for assigned issues", group: "unstarted", state: "Todo", priority: "urgent", due: "Tomorrow", dueColor: "font-semibold text-sand-700", people: ["FR", "MS"] },
  { id: "API-17", title: "Cursor pagination for activity", group: "review", state: "In Review", priority: "medium", due: "Nov 29", dueColor: "text-slate-600", people: ["FR"] },
  { id: "WEB-38", title: "Fix label contrast in board view", group: "started", state: "In Progress", priority: "low", due: "Nov 25", dueColor: "font-semibold text-clay-700", people: ["FR", "RN"] },
  { id: "WEB-51", title: "Pricing page hero illustration", group: "backlog", state: "Backlog", priority: "none", due: "Dec 6", dueColor: "text-slate-600", people: ["FR"] },
  { id: "API-21", title: "Rate limit headers on invites", group: "completed", state: "Done", priority: "medium", due: "Nov 24", dueColor: "text-slate-600", people: ["FR", "DK"] },
];

const tabs = ["Assigned", "Created", "Due soon"];

export default function YourIssues() {
  return (
    <section className="min-w-0 flex-[2_1_560px]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold">Your issues</h2>
        <div role="tablist" aria-label="Filter your issues" className="segment">
          {tabs.map((tab, index) => (
            <button key={tab} type="button" role="tab" aria-selected={index === 0} className={`segment-item ${index === 0 ? "segment-active" : ""}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500">
                <th className="px-[18px] py-2.5 font-medium">Issue</th>
                <th className="px-2 py-2.5 font-medium">State</th>
                <th className="px-2 py-2.5 font-medium">Priority</th>
                <th className="px-2 py-2.5 font-medium">Due</th>
                <th className="py-2.5 pl-2 pr-[18px] font-medium">People</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((issue) => (
                <tr key={issue.id} className="border-t border-slate-100 transition hover:bg-slate-50">
                  <td className="px-[18px] py-[11px]">
                    <Link href="/workspaces/nova-studio/projects/web/issues/42" className="flex items-center gap-2.5">
                      <span className="min-w-[54px] text-xs text-slate-500">{issue.id}</span>
                      <span className="font-medium">{issue.title}</span>
                    </Link>
                  </td>
                  <td className="px-2 py-[11px]">
                    <StatePill group={issue.group} label={issue.state} />
                  </td>
                  <td className="px-2 py-[11px]">
                    <PriorityLabel level={issue.priority} />
                  </td>
                  <td className={`whitespace-nowrap px-2 py-[11px] ${issue.dueColor}`}>{issue.due}</td>
                  <td className="py-[11px] pl-2 pr-[18px]">
                    <AvatarGroup codes={issue.people} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link href="/workspaces/nova-studio/projects/web/issues" className="flex h-11 items-center gap-1.5 border-t border-slate-100 px-[18px] text-sm font-semibold text-brand-600">
          See all issues
          <Icon name="arrowRight" size={15} />
        </Link>
      </div>
    </section>
  );
}