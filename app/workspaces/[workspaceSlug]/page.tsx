import Header from "@/components/layout/Header";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import SummaryBar from "@/components/dashboard/SummaryBar";
import YourIssues from "@/components/dashboard/YourIssues";
import StateBreakdown from "@/components/dashboard/StateBreakdown";
import LatelyFeed from "@/components/dashboard/LatelyFeed";

export default function DashboardPage() {
  return (
    <>
      <Header crumbs={["Nova Studio", "Dashboard"]} />
      <div className="page max-w-[1240px] pb-14">
        <DashboardHeader />
        <SummaryBar />
        <div className="flex flex-wrap items-start gap-6">
          <YourIssues />
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-6">
            <StateBreakdown />
            <LatelyFeed />
          </div>
        </div>
      </div>
    </>
  );
}