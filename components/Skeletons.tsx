export function PostCardSkeleton() {
  return (
    <article className="post-card skeleton-card">
      <div className="skeleton skeleton-image"></div>
      <div className="post-card-content">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text short"></div>
        <div className="post-card-meta">
          <div className="skeleton skeleton-meta"></div>
          <div className="skeleton skeleton-meta"></div>
        </div>
        <div className="post-card-tags">
          <div className="skeleton skeleton-tag"></div>
          <div className="skeleton skeleton-tag"></div>
        </div>
      </div>
    </article>
  );
}

export function PostGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="posts-grid">
      {Array.from({ length: count }).map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PostDetailSkeleton() {
  return (
    <article className="post-detail">
      <div className="skeleton skeleton-back-link"></div>
      <div className="skeleton skeleton-hero-image"></div>
      <header className="post-header">
        <div className="skeleton skeleton-title-large"></div>
        <div className="post-meta">
          <div className="skeleton skeleton-meta"></div>
          <div className="skeleton skeleton-meta"></div>
        </div>
        <div className="post-tags">
          <div className="skeleton skeleton-tag"></div>
          <div className="skeleton skeleton-tag"></div>
          <div className="skeleton skeleton-tag"></div>
        </div>
      </header>
      <div className="post-content">
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text short"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-text"></div>
      </div>
    </article>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div className="category-card">
      <div className="skeleton skeleton-title"></div>
      <div className="skeleton skeleton-text short"></div>
      <div className="skeleton skeleton-link"></div>
    </div>
  );
}

export function CategoryGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="categories-grid">
      {Array.from({ length: count }).map((_, i) => (
        <CategoryCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function CommentSkeleton() {
  return (
    <div className="comment">
      <div className="comment-header">
        <div className="skeleton skeleton-meta"></div>
        <div className="skeleton skeleton-meta short"></div>
      </div>
      <div className="skeleton skeleton-text"></div>
      <div className="skeleton skeleton-text short"></div>
    </div>
  );
}

export function CommentListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="comments-list">
      {Array.from({ length: count }).map((_, i) => (
        <CommentSkeleton key={i} />
      ))}
    </div>
  );
}
