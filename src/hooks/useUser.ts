import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { userKeys } from "./useUsers";
import type { User } from "@/types";

export function useUser(id: number) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: async (): Promise<User> => {
      const { data } = await api.get(`/users/${id}`);
      return data;
    },
    enabled: !!id && !isNaN(id),
  });
}
