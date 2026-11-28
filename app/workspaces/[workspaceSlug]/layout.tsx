import Sidebar from "@/components/layout/Sidebar";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-wrap bg-canvas">
      <Sidebar />
      <main className="flex min-w-0 flex-[999_1_560px] flex-col">{children}</main>
    </div>
  );
}