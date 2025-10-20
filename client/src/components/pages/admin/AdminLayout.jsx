import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // 認証状態をバックエンドAPIで検証
    const checkAuth = async () => {
      const adminToken = sessionStorage.getItem('adminToken');
      const loginTime = sessionStorage.getItem('adminLoginTime');
      
      if (!adminToken || !loginTime) {
        navigate('/admin/login');
        setIsLoading(false);
        return;
      }

      // セッション期限チェック (24時間)
      const loginDate = new Date(loginTime);
      const now = new Date();
      const diffInHours = (now - loginDate) / (1000 * 60 * 60);
      
      if (diffInHours >= 24) {
        // セッション期限切れ
        sessionStorage.removeItem('adminToken');
        sessionStorage.removeItem('adminEmail');
        sessionStorage.removeItem('adminLoginTime');
        navigate('/admin/login');
        setIsLoading(false);
        return;
      }

      // バックエンドでトークンを検証
      try {
        const response = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${adminToken}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          setIsAuthenticated(true);
        } else {
          // 認証失敗
          sessionStorage.removeItem('adminToken');
          sessionStorage.removeItem('adminEmail');
          sessionStorage.removeItem('adminLoginTime');
          navigate('/admin/login');
        }
      } catch (error) {
        console.error('Authentication verification error:', error);
        navigate('/admin/login');
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, [navigate]);

  // ログアウト機能
  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminEmail');
    sessionStorage.removeItem('adminLoginTime');
    navigate('/admin/login');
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
          <Outlet />
        </main>
      </div>
    </div>
  );
}
