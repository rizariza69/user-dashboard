import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <p className="text-8xl font-bold text-gray-100">404</p>
      <h2 className="text-2xl font-bold text-gray-800 -mt-8 mb-2">
        User not found
      </h2>
      <p className="text-gray-500 mb-6">
        The user you're looking for doesn't exist or has been removed.
      </p>
      <Link
        href="/users"
        className={`px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600
                   transition-colors font-medium inline-block`}
      >
        Back to Users
      </Link>
    </div>
  );
}
