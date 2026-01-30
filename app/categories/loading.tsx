import { CategoryGridSkeleton } from '@/components/Skeletons';

export default function Loading() {
  return (
    <main className="main-content">
      <div className="categories-header">
        <h1>Categories</h1>
      </div>
      <CategoryGridSkeleton count={4} />
    </main>
  );
}
