"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import UserAvatar from "@/components/ui/UserAvatar";
import { useMe } from "@/hooks/useMe";

export default function WorkspacesTopBar() {
  const me = useMe();
  const name = me.data?.display_name ?? "";

  return (
    <header className="flex items-center justify-between gap-4 border-b border-line bg-white px-8 py-4">
      <Link href="/workspaces" className="flex items-center gap-2.5 text-ink">
        <span className="h-[11px] w-[11px] rounded-full bg-brand-400" />
        <span className="font-display text-[19px] font-semibold tracking-tight">TaskFlow</span>
      </Link>
      <div className="flex items-center gap-3">
        {name && <UserAvatar name={name} />}
        <span className="text-sm font-semibold">{name}</span>
        <Link href="/login" className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-[13px] font-semibold text-slate-600">
          <Icon name="logout" size={16} />
          Sign out
        </Link>
      </div>
    </header>
  );
}