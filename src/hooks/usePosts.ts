import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import type { Post } from "@/types";

export const postKeys = {
  all: ["posts"] as const,
  byUser: (userId: number) => ["posts", "user", userId] as const,
};

export function useAllPosts() {
  return useQuery({
    queryKey: postKeys.all,
    queryFn: async (): Promise<Post[]> => {
      const { data } = await api.get("/posts");
      return data;
    },
    staleTime: 10 * 60 * 1000,
  });
}

export function useUserPosts(userId: number) {
  return useQuery({
    queryKey: postKeys.byUser(userId),
    queryFn: async (): Promise<Post[]> => {
      const { data } = await api.get(`/posts?userId=${userId}`);
      return data;
    },
    enabled: !!userId,
  });
}
