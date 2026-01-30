import Link from 'next/link';
import { Post } from '@/lib/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="post-card">
      {post.image && (
        <div className="post-card-image">
          <img src={post.image} alt={post.title} />
        </div>
      )}
      <div className="post-card-content">
        <Link href={`/posts/${post._id}`}>
          <h2 className="post-card-title">{post.title}</h2>
        </Link>
        <p className="post-card-excerpt">
          {post.content.length > 150
            ? `${post.content.substring(0, 150)}...`
            : post.content}
        </p>
        <div className="post-card-meta">
          <span className="post-card-author">By {post.author}</span>
          <span className="post-card-date">{formattedDate}</span>
        </div>
        {post.tags.length > 0 && (
          <div className="post-card-tags">
            {post.tags.map((tag) => (
              <Link key={tag} href={`/?tag=${tag}`} className="tag">
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
