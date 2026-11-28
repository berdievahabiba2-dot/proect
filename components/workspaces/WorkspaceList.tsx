"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import ErrorText from "@/components/ui/ErrorText";
import { useMe } from "@/hooks/useMe";
import { useWorkspaces } from "@/hooks/useWorkspaces";
import { initials, pickColor } from "@/lib/format";

const colors = ["bg-brand-100 text-brand-700", "bg-mist-300 text-sage-700", "bg-sand-100 text-brand-700"];

export default function WorkspaceList() {
  const me = useMe();
  const workspaces = useWorkspaces();

  if (workspaces.isLoading) return <p className="text-sm text-slate-500">Loading workspaces…</p>;
  if (workspaces.error) return <ErrorText error={workspaces.error} />;
  if (workspaces.data?.length === 0) return <p className="text-sm text-slate-600">You have no workspaces yet. Create the first one below.</p>;

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
      {workspaces.data?.map((workspace) => {
        const isOwner = workspace.owner_id === me.data?.id;
        const created = new Date(workspace.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" });

        return (
          <Link
            key={workspace.id}
            href={`/workspaces/${workspace.slug}`}
            className={`flex flex-col gap-[18px] rounded-xl bg-white p-[22px] text-ink transition ${
              isOwner ? "border-2 border-brand-400 ring-4 ring-brand-50" : "border border-line hover:border-slate-300"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <span className={`flex h-[52px] w-[52px] items-center justify-center rounded-lg font-display text-lg font-semibold ${pickColor(workspace.name, colors)}`}>
                {initials(workspace.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-bold">{workspace.name}</span>
                <span className="block text-[13px] text-slate-500">/{workspace.slug}</span>
              </span>
              {isOwner && (
                <span className="inline-flex h-6 items-center gap-1 rounded-full bg-sand-50 px-2.5 text-xs font-bold text-sand-700">
                  <Icon name="crown" size={13} />
                  Owner
                </span>
              )}
            </div>
            <div className="flex items-center justify-between text-[13px] text-slate-500">
              <span>Created {created}</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-brand-600">
                Open
                <Icon name="arrowRight" size={16} />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}