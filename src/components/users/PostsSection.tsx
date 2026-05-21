"use client";

import { useState } from "react";
import { useUserPosts } from "@/hooks/usePosts";
import { Skeleton } from "@/components/ui/Skeleton";

interface PostsSectionProps {
  userId: number;
}

export function PostsSection({ userId }: PostsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { data: posts, isLoading, error } = useUserPosts(userId);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="p-3 border border-gray-100 rounded-xl space-y-2"
          >
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  if (error || !posts) {
    return <p className="text-sm text-red-500">Failed to load posts</p>;
  }

  const displayed = showAll ? posts : posts.slice(0, 3);

  return (
    <div className="space-y-3">
      {posts.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No posts yet</p>
      ) : (
        <>
          {displayed.map((post) => (
            <div
              key={post.id}
              className="p-3 bg-gray-50 border border-gray-100 rounded-xl hover:border-blue-200 transition-colors"
            >
              <p className="text-sm font-medium text-gray-800 capitalize line-clamp-1">
                {post.title}
              </p>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                {post.body}
              </p>
            </div>
          ))}

          {posts.length > 3 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-xs text-blue-500 hover:text-blue-700 font-medium transition-colors"
            >
              {showAll ? "Show less" : `Show ${posts.length - 3} more posts`}
            </button>
          )}
        </>
      )}
    </div>
  );
}
