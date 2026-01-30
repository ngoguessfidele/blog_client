'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="header">
      <div className="header-content">
        <Link href="/" className="logo">
          📝 Blog
        </Link>
        <nav className="nav">
          <Link 
            href="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            href="/posts/new" 
            className={`nav-link ${isActive('/posts/new') ? 'active' : ''}`}
          >
            Write Post
          </Link>
          <Link 
            href="/categories" 
            className={`nav-link ${isActive('/categories') ? 'active' : ''}`}
          >
            Categories
          </Link>
        </nav>
      </div>
    </header>
  );
}
