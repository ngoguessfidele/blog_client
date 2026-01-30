'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createCategory } from '@/lib/api';
import { CreateCategoryDto } from '@/lib/types';

export default function NewCategoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<CreateCategoryDto>({
    name: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const categoryData: CreateCategoryDto = {
        name: formData.name,
      };

      if (formData.description?.trim()) {
        categoryData.description = formData.description.trim();
      }

      await createCategory(categoryData);
      router.push('/categories');
    } catch (err: any) {
      setError(err.message || 'Failed to create category');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-content">
      <div className="form-container">
        <Link href="/categories" className="back-link">
          ← Back to Categories
        </Link>

        <h1>Create New Category</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="category-form">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              minLength={2}
              maxLength={50}
              placeholder="Enter category name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description (optional)</label>
            <textarea
              id="description"
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              maxLength={200}
              placeholder="Enter category description"
            />
          </div>

          <div className="form-actions">
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? 'Creating...' : 'Create Category'}
            </button>
            <Link href="/categories" className="cancel-btn">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
