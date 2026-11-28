import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { User } from "@/lib/types";

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: () => api<User>("/auth/me"),
  });
}