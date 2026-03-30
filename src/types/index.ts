// ── Knowledge Base Types ───────────────────────────────────────────────────

export type Category =
  | "Engineering"
  | "Design"
  | "Product"
  | "Marketing"
  | "HR"
  | "Finance"
  | "General";

export interface Article {
  id: string;
  title: string;
  description: string;
  category: Category;
  author: Author;
  tags: string[];
  views: number;
  updatedAt: string;
  pinned?: boolean;
}

export interface Author {
  name: string;
  avatar: string;
  initials: string;
}

export interface CreateArticlePayload {
  title: string;
  description: string;
  category: Category;
  tags: string[];
}

// ── Navigation Types ───────────────────────────────────────────────────────

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  count?: number;
  active?: boolean;
}

// ── Filter Types ───────────────────────────────────────────────────────────

export type SortOption = "recent" | "views" | "title";
export type ViewMode = "grid" | "list";
