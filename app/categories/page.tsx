import Link from 'next/link';
import { getCategories } from '@/lib/api';
import { Category } from '@/lib/types';

export default async function CategoriesPage() {
  const response = await getCategories();
  // Handle both array and paginated response formats
  const categories: Category[] = Array.isArray(response) ? response : (response as any).data || [];

  return (
    <main className="main-content">
      <div className="categories-header">
        <h1>Categories</h1>
        <Link href="/categories/new" className="new-category-btn">
          + New Category
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="no-categories">
          <p>No categories yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category._id} className="category-card">
              <h2>{category.name}</h2>
              {category.description && (
                <p className="category-description">{category.description}</p>
              )}
              <Link
                href={`/?category=${category._id}`}
                className="view-posts-link"
              >
                View Posts →
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
