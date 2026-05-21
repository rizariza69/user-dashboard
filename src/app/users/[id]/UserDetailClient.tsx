"use client";

import Link from "next/link";
import { useUser } from "@/hooks/useUser";
import { PostsSection } from "@/components/users/PostsSection";
import { TodosSection } from "@/components/users/TodosSection";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { notFound } from "next/navigation";

interface UserDetailClientProps {
  userId: number;
}

export default function UserDetailClient({ userId }: UserDetailClientProps) {
  const { data: user, isLoading, error, refetch } = useUser(userId);
  if (!isLoading && !user && !error) {
    notFound();
  }
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/users"
        className="inline-flex items-center gap-1.5 text-sm text-gray-300
                   hover:text-blue-500 transition-colors mb-6 group"
      >
        <svg
          className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Users
      </Link>

      {error && (
        <ErrorMessage
          message={
            error instanceof Error ? error.message : "Failed to load user"
          }
          onRetry={refetch}
        />
      )}

      {isLoading && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-start gap-4 mb-6">
              <Skeleton className="w-20 h-20 rounded-2xl" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-7 w-48" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      )}

      {user && !isLoading && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="h-20 bg-liniear-to-r from-blue-500 to-cyan-400" />
            <div className="px-6 pb-6">
              <div className="-mt-10 mb-4">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-lg border-4 border-white flex items-center justify-center text-2xl font-bold text-blue-500">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
              </div>
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                  {user.name}
                </h1>
                <p className="text-gray-500">@{user.username}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoCard title="Contact" icon="📧">
                  <InfoRow label="Email" value={user.email} />
                  <InfoRow label="Phone" value={user.phone} />
                  <InfoRow
                    label="Website"
                    value={user.website}
                    isLink={`https://${user.website}`}
                  />
                </InfoCard>
                <InfoCard title="Company" icon="🏢">
                  <InfoRow label="Name" value={user.company.name} />
                  <InfoRow
                    label="Tagline"
                    value={`"${user.company.catchPhrase}"`}
                  />
                </InfoCard>
                <InfoCard title="Address" icon="📍">
                  <InfoRow
                    label="Street"
                    value={`${user.address.street}, ${user.address.suite}`}
                  />
                  <InfoRow label="City" value={user.address.city} />
                  <InfoRow label="Zip" value={user.address.zipcode} />
                </InfoCard>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span>📝</span> Posts
              </h2>
              <PostsSection userId={user.id} />
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span>✅</span> Todos
              </h2>
              <TodosSection userId={user.id} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
        <span>{icon}</span> {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  isLink,
}: {
  label: string;
  value: string;
  isLink?: string;
}) {
  return (
    <div>
      <dt className="text-xs text-gray-400">{label}</dt>
      {isLink ? (
        <a
          href={isLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-500 hover:underline"
        >
          {value}
        </a>
      ) : (
        <dd className="text-sm text-gray-700 wrap-break-word">{value}</dd>
      )}
    </div>
  );
}
