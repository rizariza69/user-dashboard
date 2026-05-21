import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "User Dashboard | MAMPU",
  description: "User management dashboard built with Next.js and React Query",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <Providers>
          <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-liniear-to-br from-blue-500 to-cyan-400 rounded-lg" />
                <span className="font-bold text-xl text-gray-900">
                  User<span className="text-blue-500">Dashboard</span>
                </span>
              </div>
              <nav>
                <a
                  href="/users"
                  className="text-sm text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Users
                </a>
              </nav>
            </div>
          </header>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
