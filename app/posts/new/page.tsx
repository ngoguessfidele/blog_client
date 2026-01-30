'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createPost, getCategories, getAllTags } from '@/lib/api';
import { Category, CreatePostDto } from '@/lib/types';
import ImageUpload from '@/components/ImageUpload';

export default function NewPostPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [existingTags, setExistingTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState('');
  
  const [formData, setFormData] = useState<CreatePostDto>({
    title: '',
    content: '',
    author: '',
    tags: [],
    image: '',
    categoryId: '',
  });

  useEffect(() => {
    loadCategories();
    loadTags();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      // Handle both array and paginated response formats
      setCategories(Array.isArray(data) ? data : (data as any).data || []);
    } catch (err) {
      console.error('Failed to load categories:', err);
      setCategories([]);
    }
  };

  const loadTags = async () => {
    try {
      const data = await getAllTags();
      // Handle both array and object response formats
      setExistingTags(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load tags:', err);
      setExistingTags([]);
    }
  };

  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !formData.tags?.includes(tag)) {
      setFormData({
        ...formData,
        tags: [...(formData.tags || []), tag],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags?.filter((t) => t !== tagToRemove),
    });
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Clean up empty optional fields
      const postData: CreatePostDto = {
        title: formData.title,
        content: formData.content,
        author: formData.author,
      };

      if (formData.tags && formData.tags.length > 0) {
        postData.tags = formData.tags;
      }

      if (formData.image?.trim()) {
        postData.image = formData.image.trim();
      }

      if (formData.categoryId?.trim()) {
        postData.categoryId = formData.categoryId.trim();
      }

      console.log('Submitting post data:', postData);
      const newPost = await createPost(postData);
      console.log('Created post:', newPost);
      router.push(`/posts/${newPost._id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-content">
      <div className="form-container">
        <Link href="/" className="back-link">
          ← Back to Posts
        </Link>

        <h1>Create New Post</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="post-form">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              minLength={3}
              maxLength={200}
              placeholder="Enter post title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              required
              minLength={2}
              maxLength={100}
              placeholder="Enter author name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
              rows={10}
              placeholder="Write your post content here..."
            />
          </div>

          <div className="form-group">
            <label>Image (optional)</label>
            <ImageUpload
              onUpload={(url) => {
                console.log('Image uploaded, URL:', url);
                setFormData((prev) => ({ ...prev, image: url }));
              }}
              currentImage={formData.image}
            />
            <p className="form-hint">Or enter a URL directly:</p>
            <input
              type="url"
              id="image"
              value={formData.image || ''}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category (optional)</label>
            <select
              id="category"
              value={formData.categoryId || ''}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Tags (optional)</label>
            <div className="tags-input-container">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder="Type a tag and press Enter"
                list="existing-tags"
              />
              <datalist id="existing-tags">
                {existingTags.map((tag) => (
                  <option key={tag} value={tag} />
                ))}
              </datalist>
              <button type="button" onClick={handleAddTag} className="add-tag-btn">
                Add
              </button>
            </div>
            {formData.tags && formData.tags.length > 0 && (
              <div className="selected-tags">
                {formData.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="remove-tag-btn"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? 'Creating...' : 'Create Post'}
            </button>
            <Link href="/" className="cancel-btn">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
