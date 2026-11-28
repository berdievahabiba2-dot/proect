import WorkspacesTopBar from "@/components/workspaces/WorkspacesTopBar";
import WorkspaceList from "@/components/workspaces/WorkspaceList";
import CreateWorkspaceForm from "@/components/workspaces/CreateWorkspaceForm";

export default function WorkspacesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <WorkspacesTopBar />
      <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-8 px-6 pb-16 pt-12">
        <div>
          <p className="text-[13px] font-semibold text-brand-600">Step 1 of 1</p>
          <h1 className="mt-1.5 font-display text-[32px] font-semibold tracking-tight">Choose a workspace</h1>
          <p className="mt-2 text-[15px] text-slate-600">A workspace holds your team, projects and issues. Pick one to open, or create a new one.</p>
        </div>
        <WorkspaceList />
        <CreateWorkspaceForm />
      </div>
    </div>
  );
}