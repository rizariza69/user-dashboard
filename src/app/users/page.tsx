"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useUsers } from "@/hooks/useUsers";
import { useAllPosts } from "@/hooks/usePosts";
import { useAllTodos } from "@/hooks/useTodos";
import { UserFiltersComponent } from "@/components/users/UserFilters";
import { TableRowSkeleton } from "@/components/ui/Skeleton";
import { Badge } from "@/components/ui/Badge";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import type { UserFilters, EnrichedUser, FilterType } from "@/types";

const defaultFilters: UserFilters = {
  search: "",
  sortField: "name",
  sortOrder: "asc",
  filterType: "all",
};

export default function UsersPage() {
  const router = useRouter();
  const [filters, setFilters] = useState<UserFilters>(defaultFilters);

  const {
    data: users,
    isLoading: usersLoading,
    error: usersError,
    refetch,
  } = useUsers();
  const { data: posts, isLoading: postsLoading } = useAllPosts();
  const { data: todos, isLoading: todosLoading } = useAllTodos();

  const isLoading = usersLoading || postsLoading || todosLoading;

  const enrichedUsers = useMemo<EnrichedUser[]>(() => {
    if (!users) return [];

    return users.map((user) => {
      const userPosts = posts?.filter((p) => p.userId === user.id) ?? [];
      const userTodos = todos?.filter((t) => t.userId === user.id) ?? [];
      const completedTodos = userTodos.filter((t) => t.completed);
      const pendingTodos = userTodos.filter((t) => !t.completed);

      return {
        ...user,
        activity: {
          totalPosts: userPosts.length,
          totalTodos: userTodos.length,
          completedTodos: completedTodos.length,
          pendingTodos: pendingTodos.length,
        },
      };
    });
  }, [users, posts, todos]);

  const filteredUsers = useMemo(() => {
    let result = [...enrichedUsers];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
      );
    }

    const filterFns: Record<FilterType, (u: EnrichedUser) => boolean> = {
      all: () => true,
      hasPending: (u) => u.activity.pendingTodos > 0,
      noCompleted: (u) => u.activity.completedTodos === 0,
      mostPending: (u) => u.activity.pendingTodos > 5,
    };
    result = result.filter(filterFns[filters.filterType]);

    result.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortField) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "email":
          comparison = a.email.localeCompare(b.email);
          break;
        case "pendingTodos":
          comparison = a.activity.pendingTodos - b.activity.pendingTodos;
          break;
        case "totalPosts":
          comparison = a.activity.totalPosts - b.activity.totalPosts;
          break;
      }

      return filters.sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [enrichedUsers, filters]);

  if (usersError) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <ErrorMessage
          message="Failed to load users. Please check your connection."
          onRetry={refetch}
        />
      </div>
    );
  }

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const avatarColors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-red-500",
    "bg-indigo-500",
    "bg-pink-500",
    "bg-teal-500",
    "bg-orange-500",
    "bg-cyan-500",
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6 shadow-sm">
        <UserFiltersComponent
          filters={filters}
          onChange={setFilters}
          totalResults={filteredUsers.length}
        />
      </div>

      <div className="hidden md:block bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Website
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Posts
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Todos
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRowSkeleton key={i} />
              ))
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-16 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <svg
                      className="w-12 h-12 text-gray-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <p className="font-medium text-gray-500">No users found</p>
                    <p className="text-sm">
                      Try adjusting your search or filter
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => router.push(`/users/${user.id}`)}
                  className="border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer
                             transition-colors group"
                  role="row"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && router.push(`/users/${user.id}`)
                  }
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full ${avatarColors[user.id % 10]}
                                   flex items-center justify-center text-white text-xs font-bold
                                   shrink-0`}
                      >
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <p
                          className={`font-medium text-gray-900 group-hover:text-blue-600
                                      transition-colors text-sm`}
                        >
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          @{user.username}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {user.email}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-blue-500">
                      {user.website}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <Badge variant="info">
                      {user.activity.totalPosts} posts
                    </Badge>
                  </td>

                  {/* Todos Badge */}
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      <Badge variant="success">
                        {user.activity.completedTodos} done
                      </Badge>
                      {user.activity.pendingTodos > 0 && (
                        <Badge variant="warning">
                          {user.activity.pendingTodos} pending
                        </Badge>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-24" />
                </div>
              </div>
            </div>
          ))
        ) : filteredUsers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center text-gray-400">
            <p className="font-medium">No users found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              onClick={() => router.push(`/users/${user.id}`)}
              className="bg-white rounded-2xl border border-gray-200 p-4 cursor-pointer
                         hover:border-blue-300 transition-all active:scale-[0.99] shadow-sm"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-12 h-12 rounded-full ${avatarColors[user.id % 10]}
                               flex items-center justify-center text-white font-bold`}
                >
                  {getInitials(user.name)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-400">@{user.username}</p>
                </div>
              </div>
              <div className="space-y-1 text-sm text-gray-600 mb-3">
                <p className="truncate">{user.email}</p>
                <p className="text-blue-500">{user.website}</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="info">{user.activity.totalPosts} posts</Badge>
                <Badge variant="success">
                  {user.activity.completedTodos} done
                </Badge>
                {user.activity.pendingTodos > 0 && (
                  <Badge variant="warning">
                    {user.activity.pendingTodos} pending
                  </Badge>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
