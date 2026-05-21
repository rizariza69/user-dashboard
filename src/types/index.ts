export interface Geo {
  lat: string;
  lng: string;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface UserActivitySignals {
  totalPosts: number;
  completedTodos: number;
  pendingTodos: number;
  totalTodos: number;
}

export interface EnrichedUser extends User {
  activity: UserActivitySignals;
}

export type SortField = "name" | "email" | "pendingTodos" | "totalPosts";
export type SortOrder = "asc" | "desc";
export type FilterType = "all" | "hasPending" | "noCompleted" | "mostPending";

export interface UserFilters {
  search: string;
  sortField: SortField;
  sortOrder: SortOrder;
  filterType: FilterType;
}
