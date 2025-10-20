import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    // 認証状態をバックエンドAPIで検証 (HttpOnly cookie使用)
    const checkAuth = async () => {
      try {
        console.log('Checking admin authentication...');
        // バックエンドでcookieを検証
        const response = await fetch('/api/admin/verify', {
          method: 'GET',
          credentials: 'include', // Important: Include cookies in requests
        });

        console.log('Auth verification response:', response.status);
        if (response.ok) {
          const data = await response.json();
          console.log('Authentication successful:', data);
          setIsAuthenticated(true);
        } else {
          // 認証失敗
          console.log('Authentication failed, redirecting to login');
          setLocation('/admin/login');
        }
      } catch (error) {
        console.error('Authentication verification error:', error);
        setLocation('/admin/login');
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, [setLocation]);

  // ログアウト機能
  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    setLocation('/admin/login');
  };

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">認証中...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // リダイレクト中
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} onLogout={handleLogout} />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <Topbar setSidebarOpen={setSidebarOpen} onLogout={handleLogout} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
