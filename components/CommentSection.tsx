'use client';

import { useState, useEffect } from 'react';
import { Comment, CreateCommentDto } from '@/lib/types';
import { getComments, createComment, deleteComment } from '@/lib/api';
import { CommentListSkeleton } from '@/components/Skeletons';

interface CommentSectionProps {
  postId: string;
}

export default function CommentSection({ postId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<CreateCommentDto>({
    author: '',
    content: '',
  });

  useEffect(() => {
    loadComments();
  }, [postId]);

  const loadComments = async () => {
    try {
      setLoading(true);
      const data = await getComments(postId);
      // Handle both array and paginated response formats
      setComments(Array.isArray(data) ? data : (data as any).data || []);
      setError(null);
    } catch (err) {
      setError('Failed to load comments');
      console.error(err);
      setComments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.author.trim() || !formData.content.trim()) return;

    try {
      setSubmitting(true);
      const newComment = await createComment(postId, formData);
      setComments([newComment, ...comments]);
      setFormData({ author: '', content: '' });
    } catch (err) {
      setError('Failed to post comment');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    try {
      await deleteComment(commentId);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (err) {
      setError('Failed to delete comment');
      console.error(err);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <section className="comment-section">
      <h3 className="comment-section-title">
        Comments ({comments.length})
      </h3>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="comment-form">
        <input
          type="text"
          placeholder="Your name"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          className="comment-input"
          required
          minLength={2}
          maxLength={100}
        />
        <textarea
          placeholder="Write a comment..."
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          className="comment-textarea"
          required
          rows={3}
        />
        <button
          type="submit"
          disabled={submitting}
          className="comment-submit-btn"
        >
          {submitting ? 'Posting...' : 'Post Comment'}
        </button>
      </form>

      {/* Error Message */}
      {error && <p className="error-message">{error}</p>}

      {/* Comments List */}
      {loading ? (
        <CommentListSkeleton count={3} />
      ) : comments.length === 0 ? (
        <p className="no-comments">No comments yet. Be the first to comment!</p>
      ) : (
        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment._id} className="comment">
              <div className="comment-header">
                <span className="comment-author">{comment.author}</span>
                <span className="comment-date">{formatDate(comment.createdAt)}</span>
              </div>
              <p className="comment-content">{comment.content}</p>
              <button
                onClick={() => handleDelete(comment._id)}
                className="comment-delete-btn"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
