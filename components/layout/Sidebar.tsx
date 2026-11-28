"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { IconName } from "@/components/ui/Icon";
import Avatar from "@/components/ui/Avatar";
import ProjectChip, { ProjectCode } from "@/components/ui/ProjectChip";

const base = "/workspaces/nova-studio";
const web = `${base}/projects/web`;

const mainLinks: { href: string; icon: IconName; label: string; badge?: number }[] = [
  { href: base, icon: "dashboard", label: "Dashboard" },
  { href: `${base}/inbox`, icon: "inbox", label: "Inbox", badge: 4 },
  { href: `${base}/projects`, icon: "folder", label: "All projects" },
];

const projectLinks: { href: string; icon: IconName; label: string }[] = [
  { href: `${web}/issues`, icon: "issue", label: "Issues" },
  { href: `${web}/cycles`, icon: "cycle", label: "Cycles" },
  { href: `${web}/modules`, icon: "module", label: "Modules" },
  { href: `${web}/settings`, icon: "sliders", label: "Settings" },
];

const otherProjects: { code: ProjectCode; name: string }[] = [
  { code: "MOB", name: "Mobile App" },
  { code: "API", name: "Backend API" },
];

export default function Sidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === `${web}/issues`) return pathname.startsWith(href) || pathname === `${web}/board`;
    return pathname === href;
  }

  return (
    <aside className="flex flex-[1_1_248px] flex-col gap-5 border-r border-mist-200 bg-mist-100 px-3.5 pb-[18px] pt-6 text-mist-800">
      <Link href={base} className="flex items-center gap-2 px-2.5 text-ink">
        <span className="h-[11px] w-[11px] rounded-full bg-brand-400" />
        <span className="font-display text-[22px] font-semibold tracking-tight">TaskFlow</span>
      </Link>

      <Link href="/workspaces" className="flex items-center gap-2.5 rounded-lg border border-mist-200 bg-white px-2.5 py-2 text-ink">
        <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-md bg-brand-100 text-xs font-bold text-brand-700">NS</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">Nova Studio</span>
          <span className="block text-xs text-mist-600">6 members</span>
        </span>
        <Icon name="updown" size={16} className="text-mist-600" />
      </Link>

      <button type="button" className="flex h-[38px] items-center gap-2.5 rounded-lg border border-mist-200 bg-white/55 px-3 text-sm text-mist-600">
        <Icon name="search" size={16} />
        <span className="flex-1 text-left">Search</span>
        <kbd className="rounded-[5px] border border-mist-200 bg-white px-1.5 py-px font-sans text-[11px]">Ctrl K</kbd>
      </button>

      <nav aria-label="Main" className="flex flex-col gap-0.5">
        {mainLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`flex min-h-[38px] items-center gap-2.5 rounded-lg px-2.5 text-sm transition hover:bg-white/75 ${
              isActive(link.href) ? "bg-white font-semibold text-ink" : "font-medium"
            }`}
          >
            <Icon name={link.icon} className={isActive(link.href) ? "text-brand-600" : "text-mist-600"} />
            <span className="flex-1">{link.label}</span>
            {link.badge && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[11px] font-bold text-white">
                {link.badge}
              </span>
            )}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-0.5">
        <div className="flex items-center justify-between pb-1.5 pl-2.5 pr-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-mist-600">Projects</span>
          <button type="button" aria-label="New project" className="flex h-7 w-7 items-center justify-center rounded-md text-mist-600 transition hover:bg-white/75">
            <Icon name="plus" size={16} />
          </button>
        </div>

        <Link href={`${web}/issues`} className="flex min-h-[38px] items-center gap-2.5 rounded-lg px-2.5 text-sm font-semibold text-ink transition hover:bg-white/75">
          <ProjectChip code="WEB" />
          <span className="flex-1">Website Redesign</span>
          <Icon name="down" size={16} className="text-mist-600" />
        </Link>

        {projectLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`flex min-h-[34px] items-center gap-2.5 rounded-lg pl-[34px] pr-2.5 text-[13px] transition hover:bg-white/75 ${
              isActive(link.href) ? "bg-white font-semibold text-ink" : "font-medium"
            }`}
          >
            <Icon name={link.icon} size={16} className={isActive(link.href) ? "text-brand-600" : "text-mist-600"} />
            {link.label}
          </Link>
        ))}

        {otherProjects.map((project) => (
          <Link key={project.code} href={`${web}/issues`} className="flex min-h-[38px] items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium transition hover:bg-white/75">
            <ProjectChip code={project.code} />
            <span className="flex-1">{project.name}</span>
            <Icon name="right" size={16} className="text-mist-600" />
          </Link>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-2 border-t border-mist-200 pt-3.5">
        <Link
          href={`${base}/settings`}
          aria-current={isActive(`${base}/settings`) ? "page" : undefined}
          className={`flex min-h-[38px] items-center gap-2.5 rounded-lg px-2.5 text-sm transition hover:bg-white/75 ${
            isActive(`${base}/settings`) ? "bg-white font-semibold text-ink" : "font-medium"
          }`}
        >
          <Icon name="users" className={isActive(`${base}/settings`) ? "text-brand-600" : "text-mist-600"} />
          Members & settings
        </Link>
        <div className="flex items-center gap-2.5 pl-2 pr-1 pt-1">
          <Avatar code="FR" size={34} />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-ink">Fotima R.</span>
            <span className="block text-xs text-mist-600">fotima@novastudio.dev</span>
          </span>
          <Link href="/login" aria-label="Sign out" className="flex h-[34px] w-[34px] items-center justify-center rounded-lg text-mist-600 transition hover:bg-white/75">
            <Icon name="logout" />
          </Link>
        </div>
      </div>
    </aside>
  );
}