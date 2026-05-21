import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import type { User } from "@/types";

export const userKeys = {
  all: ["users"] as const,
  detail: (id: number) => ["users", id] as const,
};

export function useUsers() {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: async (): Promise<User[]> => {
      const { data } = await api.get("/users");
      return data;
    },
  });
}
