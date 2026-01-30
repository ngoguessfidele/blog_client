// Types matching the backend data structures

export interface Post {
  _id: string;
  title: string;
  content: string;
  author: string;
  tags: string[];
  image?: string;
  categoryId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// Request DTOs
export interface CreatePostDto {
  title: string;
  content: string;
  author: string;
  tags?: string[];
  image?: string;
  categoryId?: string;
}

export interface UpdatePostDto {
  title?: string;
  content?: string;
  author?: string;
  tags?: string[];
  image?: string;
  categoryId?: string;
}

export interface CreateCategoryDto {
  name: string;
  description?: string;
}

export interface CreateCommentDto {
  author: string;
  content: string;
}

export interface PostFilters {
  page?: number;
  limit?: number;
  pageSize?: number;
  search?: string;
  author?: string;
  tag?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
