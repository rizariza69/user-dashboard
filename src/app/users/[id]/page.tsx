import { Metadata } from "next";
import { notFound } from "next/navigation";
import UserDetailClient from "./UserDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        next: { revalidate: 60 },
      },
    );

    if (!res.ok) {
      return {
        title: "User Not Found",
      };
    }

    const user = await res.json();

    return {
      title: `${user.name} | UserOps`,
      description: `Profile of ${user.name} - ${user.email} | ${user.company.name}`,
    };
  } catch {
    return {
      title: "User Details | UserOps",
    };
  }
}

export default async function UserDetailPage({ params }: PageProps) {
  const { id } = await params;

  const userId = Number(id);

  console.log(userId);

  if (!Number.isInteger(userId) || userId <= 0) {
    notFound();
  }

  return <UserDetailClient userId={userId} />;
}
