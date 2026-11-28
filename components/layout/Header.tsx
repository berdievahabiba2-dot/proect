import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Avatar from "@/components/ui/Avatar";

export default function Header({ crumbs }: { crumbs: string[] }) {
  return (
    <header className="flex flex-wrap items-center gap-3 border-b border-line bg-canvas px-10 py-3.5">
      <nav aria-label="Breadcrumb" className="flex min-w-0 flex-[1_1_260px] items-center gap-2 text-sm text-slate-500">
        {crumbs.map((crumb, index) => (
          <span key={crumb} className="flex items-center gap-2 whitespace-nowrap">
            {index > 0 && <span className="text-slate-300">/</span>}
            <span className={index === crumbs.length - 1 ? "font-semibold text-ink" : ""}>{crumb}</span>
          </span>
        ))}
      </nav>

      <label className="flex h-10 flex-[0_1_280px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-slate-500">
        <Icon name="search" size={16} />
        <input type="search" placeholder="Search issues" aria-label="Search issues" className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none" />
      </label>

      <Link
        href="/workspaces/nova-studio/inbox"
        aria-label="Notifications, 4 unread"
        className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
      >
        <Icon name="bell" />
        <span className="absolute right-[9px] top-2 h-3 w-3 rounded-full border-2 border-white bg-brand-400" />
      </Link>

      <button type="button" className="btn btn-primary">
        <Icon name="plus" size={16} />
        New issue
      </button>

      <Avatar code="FR" size={36} />
    </header>
  );
}