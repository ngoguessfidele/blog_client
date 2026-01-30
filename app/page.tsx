import { Suspense } from 'react';
import { getPosts, getAllTags } from '@/lib/api';
import PostCard from '@/components/PostCard';
import SearchBar from '@/components/SearchBar';
import Pagination from '@/components/Pagination';
import { PostGridSkeleton } from '@/components/Skeletons';

interface HomePageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    tag?: string;
    author?: string;
  }>;
}

async function PostsList({
  page,
  search,
  tag,
  author,
}: {
  page: number;
  search?: string;
  tag?: string;
  author?: string;
}) {
  const response = await getPosts({
    page,
    limit: 6,
    search,
    tag,
    author,
  });

  const { data: posts, meta } = response;

  if (posts.length === 0) {
    return (
      <div className="no-posts">
        <h2>No posts found</h2>
        <p>Try adjusting your search criteria or check back later.</p>
      </div>
    );
  }

  return (
    <>
      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
      <Pagination
        currentPage={meta.page}
        totalPages={meta.totalPages}
        totalItems={meta.total}
      />
    </>
  );
}

async function TagsFilter({ currentTag }: { currentTag?: string }) {
  const tags = await getAllTags();

  return (
    <div className="tags-filter">
      <span className="tags-label">Filter by tag:</span>
      <a
        href="/"
        className={`tag-filter-btn ${!currentTag ? 'active' : ''}`}
      >
        All
      </a>
      {tags.map((tag) => (
        <a
          key={tag}
          href={`/?tag=${encodeURIComponent(tag)}`}
          className={`tag-filter-btn ${currentTag === tag ? 'active' : ''}`}
        >
          {tag}
        </a>
      ))}
    </div>
  );
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);
  const search = params.search;
  const tag = params.tag;
  const author = params.author;

  return (
    <main className="main-content">
      <section className="hero">
        <h1>Welcome to the Blog</h1>
        <p>Discover stories, thinking, and expertise from writers on any topic.</p>
      </section>

      <section className="posts-section">
        <div className="posts-header">
          <h2>Latest Posts</h2>
          <Suspense fallback={<div>Loading search...</div>}>
            <SearchBar />
          </Suspense>
        </div>

        <Suspense fallback={<div>Loading tags...</div>}>
          <TagsFilter currentTag={tag} />
        </Suspense>

        {(search || tag || author) && (
          <div className="active-filters">
            <span>Filters:</span>
            {search && <span className="filter-badge">Search: {search}</span>}
            {tag && <span className="filter-badge">Tag: {tag}</span>}
            {author && <span className="filter-badge">Author: {author}</span>}
            <a href="/" className="clear-filters">Clear all</a>
          </div>
        )}

        <Suspense fallback={<PostGridSkeleton count={6} />}>
          <PostsList page={page} search={search} tag={tag} author={author} />
        </Suspense>
      </section>
    </main>
  );
}
