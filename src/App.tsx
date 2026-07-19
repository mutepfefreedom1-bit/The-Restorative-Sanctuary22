import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomeView from './components/HomeView';
import BooksView from './components/BooksView';
import BooksPreviewView from './components/BooksPreviewView';
import LinksView from './components/LinksView';
import BlogView from './components/BlogView';
import SanctuaryChat from './components/SanctuaryChat';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');

  // Robust client-side path parsing supporting deep links and navigation
  useEffect(() => {
    const handleLocationChange = () => {
      const pathname = window.location.pathname;
      if (pathname === '/books') {
        setCurrentPath('/books');
      } else if (pathname === '/store') {
        setCurrentPath('/store');
      } else if (pathname === '/links') {
        setCurrentPath('/links');
      } else if (pathname === '/blog' || pathname.startsWith('/blog/')) {
        setCurrentPath(pathname);
      } else {
        setCurrentPath('/');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    
    // Call on initial mount
    handleLocationChange();

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const handleNavigate = (path: string, options?: { skipScroll?: boolean }) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    if (!options?.skipScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isBlogRoute = currentPath === '/blog' || currentPath.startsWith('/blog/');
  const blogSlug = currentPath.startsWith('/blog/') ? currentPath.substring('/blog/'.length) : undefined;

  // Render correct view according to the active pathname status
  return (
    <>
      {currentPath === '/links' ? (
        // Standalone mobile-first bio links page. Hide standard header & footer.
        <LinksView onNavigate={handleNavigate} />
      ) : (
        // Standard full web presentation layout including Sticky Header, Main and Footer
        <Layout currentPath={currentPath} onNavigate={handleNavigate}>
          {currentPath === '/books' ? (
            <BooksPreviewView onNavigate={handleNavigate} />
          ) : currentPath === '/store' ? (
            <BooksView />
          ) : isBlogRoute ? (
            <BlogView initialSlug={blogSlug} onNavigate={handleNavigate} />
          ) : (
            <HomeView onNavigate={handleNavigate} />
          )}
          {/* Floating Tranquil AI Chat Companion */}
          <SanctuaryChat />
        </Layout>
      )}
    </>
  );
}

