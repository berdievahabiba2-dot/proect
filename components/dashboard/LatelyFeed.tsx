import Link from "next/link";
import Avatar from "@/components/ui/Avatar";

const issueLink = "/workspaces/nova-studio/projects/web/issues/42";

export default function LatelyFeed() {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold">Lately</h2>
        <Link href="/workspaces/nova-studio/inbox" className="text-[13px] font-semibold text-brand-600">
          Inbox
        </Link>
      </div>

      <ul>
        <li className="flex gap-3 border-t border-line py-3">
          <Avatar code="AK" size={30} />
          <div className="min-w-0 text-sm leading-snug">
            <p className="text-slate-700">
              <strong className="font-semibold text-ink">Aziz</strong> assigned you to{" "}
              <Link href={issueLink} className="text-brand-600">
                WEB-42
              </Link>
            </p>
            <p className="mt-0.5 text-xs text-slate-500">12 minutes ago</p>
          </div>
        </li>

        <li className="flex gap-3 border-t border-line py-3">
          <Avatar code="MS" size={30} />
          <div className="min-w-0 text-sm leading-snug">
            <p className="text-slate-700">
              <strong className="font-semibold text-ink">Madina</strong> commented on{" "}
              <Link href={issueLink} className="text-brand-600">
                MOB-08
              </Link>
            </p>
            <p className="mt-1.5 border-l-2 border-brand-100 pl-2.5 text-[13px] text-slate-600">Can we reuse the invite email template here?</p>
            <p className="mt-1 text-xs text-slate-500">1 hour ago</p>
          </div>
        </li>

        <li className="flex gap-3 border-t border-line py-3">
          <Avatar code="RN" size={30} />
          <div className="min-w-0 text-sm leading-snug">
            <p className="text-slate-700">
              <strong className="font-semibold text-ink">Rustam</strong> moved{" "}
              <Link href={issueLink} className="text-brand-600">
                API-21
              </Link>{" "}
              to Done
            </p>
            <p className="mt-0.5 text-xs text-slate-500">3 hours ago</p>
          </div>
        </li>
      </ul>
    </section>
  );
}