import {
  Post,
  Category,
  Comment,
  PaginatedResponse,
  CreatePostDto,
  UpdatePostDto,
  CreateCategoryDto,
  CreateCommentDto,
  PostFilters,
} from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Generic fetch wrapper with error handling
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

// ============ POSTS API ============

export async function getPosts(filters?: PostFilters): Promise<PaginatedResponse<Post>> {
  const params = new URLSearchParams();
  
  if (filters?.page) params.append('page', filters.page.toString());
  if (filters?.pageSize) params.append('pageSize', filters.pageSize.toString());
  if (filters?.search) params.append('search', filters.search);
  if (filters?.author) params.append('author', filters.author);
  if (filters?.tag) params.append('tag', filters.tag);
  if (filters?.sortBy) params.append('sortBy', filters.sortBy);
  if (filters?.sortOrder) params.append('sortOrder', filters.sortOrder);

  const query = params.toString();
  return fetchApi<PaginatedResponse<Post>>(`/posts${query ? `?${query}` : ''}`);
}

export async function getPost(id: string): Promise<Post> {
  return fetchApi<Post>(`/posts/${id}`);
}

export async function createPost(data: CreatePostDto): Promise<Post> {
  return fetchApi<Post>('/posts', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updatePost(id: string, data: UpdatePostDto): Promise<Post> {
  return fetchApi<Post>(`/posts/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deletePost(id: string): Promise<void> {
  await fetchApi<void>(`/posts/${id}`, {
    method: 'DELETE',
  });
}

export async function getAllTags(): Promise<string[]> {
  return fetchApi<string[]>('/posts/tags');
}

// ============ CATEGORIES API ============

export async function getCategories(): Promise<Category[]> {
  return fetchApi<Category[]>('/categories');
}

export async function getCategory(id: string): Promise<Category> {
  return fetchApi<Category>(`/categories/${id}`);
}

export async function createCategory(data: CreateCategoryDto): Promise<Category> {
  return fetchApi<Category>('/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function searchCategories(query: string): Promise<Category[]> {
  return fetchApi<Category[]>(`/categories/search?q=${encodeURIComponent(query)}`);
}

// ============ COMMENTS API ============

export async function getComments(postId: string): Promise<Comment[]> {
  return fetchApi<Comment[]>(`/posts/${postId}/comments`);
}

export async function getCommentCount(postId: string): Promise<{ postId: string; count: number }> {
  return fetchApi<{ postId: string; count: number }>(`/posts/${postId}/comments/count`);
}

export async function createComment(postId: string, data: CreateCommentDto): Promise<Comment> {
  return fetchApi<Comment>(`/posts/${postId}/comments`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function deleteComment(id: string): Promise<void> {
  await fetchApi<void>(`/comments/${id}`, {
    method: 'DELETE',
  });
}
