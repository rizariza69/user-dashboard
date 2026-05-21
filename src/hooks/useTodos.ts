import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import type { Todo } from "@/types";

export const todoKeys = {
  all: ["todos"] as const,
  byUser: (userId: number) => ["todos", "user", userId] as const,
};

export function useAllTodos() {
  return useQuery({
    queryKey: todoKeys.all,
    queryFn: async (): Promise<Todo[]> => {
      const { data } = await api.get("/todos");
      return data;
    },
    staleTime: 10 * 60 * 1000,
  });
}

export function useUserTodos(userId: number) {
  return useQuery({
    queryKey: todoKeys.byUser(userId),
    queryFn: async (): Promise<Todo[]> => {
      const { data } = await api.get(`/todos?userId=${userId}`);
      return data;
    },
    enabled: !!userId,
  });
}
