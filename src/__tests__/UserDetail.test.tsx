import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import UserDetailClient from "@/app/users/[id]/UserDetailClient";

jest.mock("next/navigation", () => ({
  notFound: jest.fn(),
  useRouter: () => ({ push: jest.fn() }),
}));

jest.mock("@/hooks/useUser");
jest.mock("@/hooks/usePosts");
jest.mock("@/hooks/useTodos");

import { useUser } from "@/hooks/useUser";
import { useUserPosts } from "@/hooks/usePosts";
import { useUserTodos } from "@/hooks/useTodos";

const mockUser = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  phone: "1-770-736-8031",
  website: "hildegard.org",
  address: {
    street: "Kulas Light",
    suite: "Apt. 556",
    city: "Gwenborough",
    zipcode: "92998-3874",
    geo: { lat: "", lng: "" },
  },
  company: {
    name: "Romaguera-Crona",
    catchPhrase: "Multi-layered",
    bs: "harness",
  },
};

const mockPosts = [
  { userId: 1, id: 1, title: "sunt aut facere", body: "quia et suscipit" },
];

const mockTodos = [
  { userId: 1, id: 1, title: "delectus aut autem", completed: false },
  { userId: 1, id: 2, title: "quis ut nam facilis", completed: true },
];

function renderWithQuery(component: React.ReactElement) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>{component}</QueryClientProvider>,
  );
}

beforeEach(() => {
  (useUser as jest.Mock).mockReturnValue({
    data: mockUser,
    isLoading: false,
    error: null,
    refetch: jest.fn(),
  });
  (useUserPosts as jest.Mock).mockReturnValue({
    data: mockPosts,
    isLoading: false,
    error: null,
  });
  (useUserTodos as jest.Mock).mockReturnValue({
    data: mockTodos,
    isLoading: false,
    error: null,
  });
});

describe("UserDetailClient", () => {
  test("renders user details correctly", async () => {
    renderWithQuery(<UserDetailClient userId={1} />);

    await waitFor(() => {
      expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
      expect(screen.getByText("@Bret")).toBeInTheDocument();
      expect(screen.getByText("Sincere@april.biz")).toBeInTheDocument();
      expect(screen.getByText("Romaguera-Crona")).toBeInTheDocument();
    });
  });

  test("renders posts section", async () => {
    renderWithQuery(<UserDetailClient userId={1} />);

    await waitFor(() => {
      expect(screen.getByText("📝")).toBeInTheDocument();
    });
  });

  test("renders todos section", async () => {
    renderWithQuery(<UserDetailClient userId={1} />);

    await waitFor(() => {
      expect(screen.getByText("✅")).toBeInTheDocument();
    });
  });

  test("shows loading skeleton state", () => {
    (useUser as jest.Mock).mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
      refetch: jest.fn(),
    });

    renderWithQuery(<UserDetailClient userId={1} />);

    const skeletons = document.querySelectorAll(".animate-pulse");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  test("shows error message on failed fetch", async () => {
    (useUser as jest.Mock).mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error("User not found"),
      refetch: jest.fn(),
    });

    renderWithQuery(<UserDetailClient userId={999} />);

    await waitFor(() => {
      expect(screen.getByText(/user not found/i)).toBeInTheDocument();
    });
  });

  test("includes back to list link", async () => {
    renderWithQuery(<UserDetailClient userId={1} />);

    await waitFor(() => {
      const backLink = screen.getByText(/back to users/i);
      expect(backLink).toBeInTheDocument();
      expect(backLink.closest("a")).toHaveAttribute("href", "/users");
    });
  });
});
