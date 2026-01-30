import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPost, getCategory } from '@/lib/api';
import CommentSection from '@/components/CommentSection';

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  
  let post;
  try {
    post = await getPost(id);
  } catch (error) {
    notFound();
  }

  let category = null;
  if (post.categoryId) {
    try {
      category = await getCategory(post.categoryId);
    } catch (error) {
      // Category not found, continue without it
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <main className="main-content">
      <article className="post-detail">
        <Link href="/" className="back-link">
          ← Back to Posts
        </Link>

        {post.image && (
          <div className="post-hero-image">
            <img src={post.image} alt={post.title} />
          </div>
        )}

        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>
          
          <div className="post-meta">
            <span className="post-author">
              By <a href={`/?author=${encodeURIComponent(post.author)}`}>{post.author}</a>
            </span>
            <span className="post-date">{formatDate(post.createdAt)}</span>
            {category && (
              <span className="post-category">
                in <Link href={`/?category=${category._id}`}>{category.name}</Link>
              </span>
            )}
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/?tag=${encodeURIComponent(tag)}`}
                  className="tag"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </header>

        <div className="post-content">
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {post.updatedAt !== post.createdAt && (
          <p className="post-updated">
            Last updated: {formatDate(post.updatedAt)}
          </p>
        )}

        <hr className="divider" />

        <CommentSection postId={post._id} />
      </article>
    </main>
  );
}
