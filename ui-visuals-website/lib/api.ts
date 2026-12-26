export type BlogCategory = "Community" | "Design" | "Events" | "Alumni";

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | {
      type: "numberedList";
      items: { number: string; title: string; description: string }[];
    };

export interface Blog {
  _id?: string;
  id: string;
  breadcrumbLabel: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  author: string;
  titlePrefix: string;
  titleHighlight?: string;
  cardTitle: string;
  excerpt: string;
  tags: string[];
  imageSrc?: string;
  blocks: BlogBlock[];
  createdAt?: string;
  updatedAt?: string;
}

export type EventCategory = "Competitions" | "Workshops" | "Ceremonies";

export interface EventStat {
  label: string;
  value: string;
}

export interface EventHighlight {
  number: string;
  title: string;
  description: string;
  editorialTitle?: boolean;
}

export interface EventItem {
  _id?: string;
  id: string;
  breadcrumbLabel: string;
  name: string;
  meta: string;
  excerpt: string;
  category: EventCategory;
  isFeatured: boolean;
  titlePrefix: string;
  titleHighlight?: string;
  metaItems: string[];
  stats: EventStat[];
  overview: string;
  highlightsHeading: string;
  highlights: EventHighlight[];
  tags: string[];
  imageSrc?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AlumniItem {
  _id?: string;
  id: string;
  name: string;
  role: string;
  imageSrc?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  behanceUrl?: string;
  isFeatured: boolean;
  tenure?: string;
  bio?: string;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export type PersonGroup =
  | "devcorps_head"
  | "steering_leader"
  | "circle_lead"
  | "steering_member";

export interface PersonItem {
  _id?: string;
  id: string;
  name: string;
  role: string;
  group: PersonGroup;
  imageSrc?: string;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialItem {
  _id?: string;
  id: string;
  quote: string;
  name: string;
  role: string;
  avatarSrc?: string;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: "admin";
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export class ApiError extends Error {
  status: number;
  details?: { path: string; message: string }[];

  constructor(
    message: string,
    status: number,
    details?: { path: string; message: string }[]
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export async function apiFetch<T>(
  path: string,
  options?: RequestInit & { token?: string }
): Promise<T> {
  const { token, headers, ...rest } = options ?? {};

  const res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: {
      ...(rest.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (res.status === 204) {
    return undefined as T;
  }

  let data: { error?: string; details?: { path: string; message: string }[] } =
    {};
  try {
    data = await res.json();
  } catch {
    // Non-JSON response
  }

  if (!res.ok) {
    throw new ApiError(
      data.error || `Request failed with status ${res.status}`,
      res.status,
      data.details
    );
  }

  return data as T;
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function getCurrentAdmin(
  token: string
): Promise<{ user: AuthUser }> {
  return apiFetch<{ user: AuthUser }>("/auth/me", { token });
}

export async function uploadImage(
  file: File,
  token: string
): Promise<{ url: string }> {
  const formData = new FormData();
  formData.append("image", file);
  return apiFetch<{ url: string }>("/uploads", {
    method: "POST",
    body: formData,
    token,
  });
}
