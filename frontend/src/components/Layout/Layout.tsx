import React, { useState } from 'react';
import Head from 'next/head';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/router';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  showSidebar?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title = 'مولد المحتوى بالذكاء الاصطناعي',
  description = 'منصة متكاملة لتوليد المحتوى التسويقي للمتاجر الإلكترونية باستخدام الذكاء الاصطناعي',
  showSidebar = true 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  // Public pages that don't require authentication
  const publicPages = ['/login', '/register', '/'];

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="loading-dots">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated and not on a public page
  if (!isAuthenticated && !publicPages.includes(router.pathname)) {
    router.push('/login');
    return null;
  }

  // Don't show layout for public pages
  if (publicPages.includes(router.pathname)) {
    return (
      <>
        <Head>
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <Header />
        
        <div className="flex">
          {/* Sidebar */}
          {showSidebar && (
            <Sidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
            />
          )}

          {/* Main Content */}
          <main className={`flex-1 ${showSidebar ? 'lg:mr-64' : ''} min-h-screen`}>
            <div className="p-4 lg:p-8">
              {children}
            </div>
          </main>
        </div>

        {/* Mobile Sidebar Toggle */}
        {showSidebar && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="fixed bottom-4 right-4 lg:hidden z-40 bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}
      </div>
    </>
  );
};

export default Layout;