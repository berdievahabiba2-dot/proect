export type WorkspaceRole = "owner" | "admin" | "member" | "guest";
export type ProjectRole = "admin" | "member" | "viewer";
export type StateGroup = "backlog" | "unstarted" | "started" | "completed" | "cancelled";
export type Priority = "none" | "low" | "medium" | "high" | "urgent";
export type CycleStatus = "upcoming" | "active" | "completed";
export type ModuleStatus = "backlog" | "in_progress" | "paused" | "completed" | "cancelled";
export type NotificationType = "issue_assigned" | "comment_added" | "mentioned";

export type User = {
  id: string;
  email: string;
  display_name: string;
  avatar_url: string | null;
};

export type Workspace = {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
};

export type WorkspaceMember = {
  workspace_id: string;
  user_id: string;
  role: WorkspaceRole;
  created_at: string;
  user: User;
};

export type Invite = {
  id: string;
  workspace_id: string;
  email: string;
  role: WorkspaceRole;
  token: string;
  expires_at: string;
};

export type InviteDetails = {
  id: string;
  email: string;
  role: WorkspaceRole;
  expires_at: string;
  workspace: { id: string; name: string; slug: string };
  invited_by: { id: string; display_name: string; email: string };
};

export type Project = {
  id: string;
  workspace_id: string;
  name: string;
  identifier: string;
  description: string | null;
  lead_id: string | null;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
};

export type ProjectMember = {
  project_id: string;
  user_id: string;
  role: ProjectRole;
  created_at: string;
  user: User;
};

export type State = {
  id: string;
  project_id: string;
  name: string;
  color: string;
  group: StateGroup;
  order: number;
  is_default: boolean;
};

export type Label = {
  id: string;
  project_id: string;
  name: string;
  color: string;
};

export type Issue = {
  id: string;
  project_id: string;
  sequence_id: number;
  title: string;
  state_id: string;
  priority: Priority;
  due_date: string | null;
  completed_at: string | null;
  created_by_id: string;
  created_at: string;
  assignees: { user_id: string; user: User }[];
};

export type Page<T> = {
  data: T[];
  next_cursor: string | null;
};

export type Progress = {
  total: number;
  backlog: number;
  unstarted: number;
  started: number;
  completed: number;
  cancelled: number;
  completion_percentage: number;
};

export type Cycle = {
  id: string;
  project_id: string;
  name: string;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  status: CycleStatus;
  progress?: Progress;
};

export type Module = {
  id: string;
  project_id: string;
  name: string;
  description: string | null;
  status: ModuleStatus;
  lead_id: string | null;
  start_date: string | null;
  target_date: string | null;
  progress?: Progress;
};

export type Notification = {
  id: string;
  type: NotificationType;
  issue_id: string | null;
  is_read: boolean;
  created_at: string;
  actor: { id: string; display_name: string; avatar_url: string | null };
};

export type NotificationPage = Page<Notification> & {
  unread_count: number;
};