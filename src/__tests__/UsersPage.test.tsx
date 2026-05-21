import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { UseQueryResult } from "@tanstack/react-query";
import UsersPage from "@/app/users/page";
import type { User, Post, Todo } from "@/types";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

jest.mock("@/hooks/useUsers");
jest.mock("@/hooks/usePosts");
jest.mock("@/hooks/useTodos");

import { useUsers } from "@/hooks/useUsers";
import { useAllPosts } from "@/hooks/usePosts";
import { useAllTodos } from "@/hooks/useTodos";

function mockQueryResult<TData>(
  overrides: Partial<UseQueryResult<TData, Error>>,
): UseQueryResult<TData, Error> {
  return {
    data: undefined,
    dataUpdatedAt: 0,
    error: null,
    errorUpdatedAt: 0,
    failureCount: 0,
    failureReason: null,
    fetchStatus: "idle",
    isError: false,
    isFetched: true,
    isFetchedAfterMount: true,
    isFetching: false,
    isInitialLoading: false,
    isLoading: false,
    isLoadingError: false,
    isPaused: false,
    isPending: false,
    isPlaceholderData: false,
    isRefetchError: false,
    isRefetching: false,
    isStale: false,
    isSuccess: true,
    promise: Promise.resolve(undefined as TData),
    refetch: jest.fn(),
    status: "success",
    ...overrides,
  } as UseQueryResult<TData, Error>;
}

const mockUsers: User[] = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    website: "hildegard.org",
    address: {
      street: "123 St",
      suite: "A",
      city: "NY",
      zipcode: "12345",
      geo: { lat: "0", lng: "0" },
    },
    phone: "1-770-736-8031",
    company: { name: "Romaguera", catchPhrase: "Multi-layered", bs: "harness" },
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    website: "anastasia.net",
    address: {
      street: "456 Ave",
      suite: "B",
      city: "LA",
      zipcode: "67890",
      geo: { lat: "0", lng: "0" },
    },
    phone: "010-692-6593",
    company: {
      name: "Deckow-Crist",
      catchPhrase: "Proactive",
      bs: "transition",
    },
  },
  {
    id: 3,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "Nathan@yesenia.net",
    website: "ramiro.info",
    address: {
      street: "789 Blvd",
      suite: "C",
      city: "Chicago",
      zipcode: "11111",
      geo: { lat: "0", lng: "0" },
    },
    phone: "1-463-123-4447",
    company: {
      name: "Romaguera-Jacobson",
      catchPhrase: "Face to face",
      bs: "e-enable",
    },
  },
];

const mockPosts: Post[] = [
  { userId: 1, id: 1, title: "Post 1", body: "Body 1" },
  { userId: 1, id: 2, title: "Post 2", body: "Body 2" },
];

const mockTodos: Todo[] = [
  { userId: 1, id: 1, title: "Todo 1", completed: true },
  { userId: 1, id: 2, title: "Todo 2", completed: false },
  { userId: 2, id: 3, title: "Todo 3", completed: false },
  { userId: 3, id: 4, title: "Todo 4", completed: true },
];

function renderPage() {
  return render(<UsersPage />);
}

const hasText = (pattern: string | RegExp) =>
  screen.getAllByText(pattern).length > 0;

const hasNoText = (pattern: string | RegExp) =>
  screen.queryAllByText(pattern).length === 0;

beforeEach(() => {
  jest.mocked(useUsers).mockReturnValue(
    mockQueryResult<User[]>({
      data: mockUsers,
      isLoading: false,
      isSuccess: true,
      isPending: false,
      status: "success",
    }),
  );
  jest.mocked(useAllPosts).mockReturnValue(
    mockQueryResult<Post[]>({
      data: mockPosts,
      isLoading: false,
      isSuccess: true,
      isPending: false,
      status: "success",
    }),
  );
  jest.mocked(useAllTodos).mockReturnValue(
    mockQueryResult<Todo[]>({
      data: mockTodos,
      isLoading: false,
      isSuccess: true,
      isPending: false,
      status: "success",
    }),
  );
});

describe("UsersPage", () => {
  test("renders users with derived activity signals", async () => {
    renderPage();

    await waitFor(() => {
      expect(hasText("Leanne Graham")).toBe(true);
    });
    expect(hasText(/2 posts/i)).toBe(true);
    expect(hasText(/1 done/i)).toBe(true);
    expect(hasText(/1 pending/i)).toBe(true);
  });

  test("filters users by search input", async () => {
    renderPage();

    await waitFor(() => {
      expect(hasText("Leanne Graham")).toBe(true);
    });

    const searchInput = screen.getByPlaceholderText(/search by name or email/i);
    fireEvent.change(searchInput, { target: { value: "ervin" } });

    await waitFor(() => {
      expect(hasNoText("Leanne Graham")).toBe(true);
      expect(hasText("Ervin Howell")).toBe(true);
    });
  });
  test("shows loading skeleton when fetching", () => {
    jest.mocked(useUsers).mockReturnValue(
      mockQueryResult<User[]>({
        data: undefined,
        isLoading: true,
        isSuccess: false,
        isPending: true,
        status: "pending",
        fetchStatus: "fetching",
      }),
    );
    jest.mocked(useAllPosts).mockReturnValue(
      mockQueryResult<Post[]>({
        data: undefined,
        isLoading: true,
        isSuccess: false,
        isPending: true,
        status: "pending",
        fetchStatus: "fetching",
      }),
    );
    jest.mocked(useAllTodos).mockReturnValue(
      mockQueryResult<Todo[]>({
        data: undefined,
        isLoading: true,
        isSuccess: false,
        isPending: true,
        status: "pending",
        fetchStatus: "fetching",
      }),
    );

    renderPage();

    const skeletons = screen.getAllByRole("status");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  test("shows error state when fetch fails", async () => {
    jest.mocked(useUsers).mockReturnValue(
      mockQueryResult<User[]>({
        data: undefined,
        isLoading: false,
        isSuccess: false,
        isError: true,
        isPending: false,
        status: "error",
        error: new Error("Network error"),
        refetch: jest.fn(),
      }),
    );

    renderPage();

    await waitFor(() => {
      expect(screen.getByText(/failed to load users/i)).toBeInTheDocument();
    });
  });

  test("shows empty state when no results match filter", async () => {
    renderPage();

    await waitFor(() => {
      expect(hasText("Leanne Graham")).toBe(true);
    });

    const searchInput = screen.getByPlaceholderText(/search by name or email/i);
    fireEvent.change(searchInput, { target: { value: "xyznotexist" } });

    await waitFor(() => {
      expect(hasText(/no users found/i)).toBe(true);
    });
  });

  test("applies hasPending filter correctly", async () => {
    renderPage();

    await waitFor(() => {
      expect(hasText("Leanne Graham")).toBe(true);
    });

    const pendingBtn = screen.getByText("Has Pending");
    fireEvent.click(pendingBtn);

    await waitFor(() => {
      expect(hasText("Leanne Graham")).toBe(true);
      expect(hasNoText("Clementine Bauch")).toBe(true);
    });
  });
});
