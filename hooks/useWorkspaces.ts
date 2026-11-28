import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Workspace, WorkspaceMember } from "@/lib/types";
import { useMe } from "./useMe";

export type WorkspaceForm = {
  name: string;
  slug: string;
};

export function useWorkspaces() {
  return useQuery({
    queryKey: ["workspaces"],
    queryFn: () => api<Workspace[]>("/workspaces"),
  });
}

export function useWorkspace(slug: string) {
  return useQuery({
    queryKey: ["workspaces", slug],
    queryFn: () => api<Workspace>(`/workspaces/${slug}`),
  });
}

export function useWorkspaceMembers(slug: string) {
  return useQuery({
    queryKey: ["workspaces", slug, "members"],
    queryFn: () => api<WorkspaceMember[]>(`/workspaces/${slug}/members`),
  });
}

export function useMyRole(slug: string) {
  const me = useMe();
  const members = useWorkspaceMembers(slug);

  for (const member of members.data ?? []) {
    if (member.user_id === me.data?.id) return member.role;
  }
  return undefined;
}

export function useCreateWorkspace() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: WorkspaceForm) => api<Workspace>("/workspaces", "POST", body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["workspaces"] }),
  });
}

export function useUpdateWorkspace(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: WorkspaceForm) => api<Workspace>(`/workspaces/${slug}`, "PATCH", body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["workspaces"] }),
  });
}

export function useDeleteWorkspace(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api<void>(`/workspaces/${slug}`, "DELETE"),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["workspaces"] }),
  });
}

export function useLeaveWorkspace(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api<void>(`/workspaces/${slug}/leave`, "POST"),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["workspaces"] }),
  });
}

export function useTransferOwnership(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => api<Workspace>(`/workspaces/${slug}/transfer-ownership`, "POST", { user_id: userId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["workspaces", slug] }),
  });
}