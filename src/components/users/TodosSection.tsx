"use client";

import { useState } from "react";
import { useUserTodos } from "@/hooks/useTodos";
import { Skeleton } from "@/components/ui/Skeleton";

type TodoFilter = "all" | "pending" | "completed";

interface TodosSectionProps {
  userId: number;
}

export function TodosSection({ userId }: TodosSectionProps) {
  const [filter, setFilter] = useState<TodoFilter>("all");
  const { data: todos, isLoading, error } = useUserTodos(userId);

  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <Skeleton className="w-4 h-4 rounded" />
            <Skeleton className="h-3 flex-1" />
          </div>
        ))}
      </div>
    );
  }

  if (error || !todos) {
    return <p className="text-sm text-red-500">Failed to load todos</p>;
  }

  const pendingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  const filteredTodos = todos
    .filter((t) => {
      if (filter === "pending") return !t.completed;
      if (filter === "completed") return t.completed;
      return true;
    })
    .slice(0, 10);

  return (
    <div className="space-y-3">
      <div className="flex gap-2 text-xs">
        {(["all", "pending", "completed"] as TodoFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              filter === f
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f === "all" && `All (${todos.length})`}
            {f === "pending" && `Pending (${pendingCount})`}
            {f === "completed" && `Done (${completedCount})`}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 max-h-64 overflow-y-auto">
        {filteredTodos.length === 0 ? (
          <p className="text-sm text-gray-400 italic">No todos</p>
        ) : (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-start gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div
                className={`w-4 h-4 rounded shrink-0 mt-0.5 flex items-center justify-center
                             border ${
                               todo.completed
                                 ? "bg-green-500 border-green-500"
                                 : "border-gray-300"
                             }`}
              >
                {todo.completed && (
                  <svg
                    className="w-3 h-3 text-white"
                    viewBox="0 0 12 12"
                    fill="currentColor"
                  >
                    <path
                      d="M10 3L5 8.5 2 5.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                )}
              </div>
              <span
                className={`text-xs leading-relaxed ${
                  todo.completed
                    ? "text-gray-400 line-through"
                    : "text-gray-700"
                }`}
              >
                {todo.title}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
