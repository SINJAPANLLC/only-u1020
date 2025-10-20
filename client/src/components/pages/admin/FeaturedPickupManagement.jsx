import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  Plus,
  Trash2,
  GripVertical,
  Search,
  Heart,
  Bookmark,
  TrendingUp,
  RefreshCw,
  Eye
} from 'lucide-react';
import {
  AdminPageContainer,
  AdminPageHeader,
  AdminStatsCard,
  AdminContentCard,
  AdminTableContainer,
  AdminEmptyState,
  AdminLoadingState
} from './AdminPageContainer';

const AnimatedNumber = ({ value, duration = 2 }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / (duration * 1000);
      
      if (progress < 1) {
        setDisplayValue(Math.floor(value * progress));
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}</span>;
};

export default function FeaturedPickupManagement() {
  const [featuredPicks, setFeaturedPicks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [stats, setStats] = useState({
    total: 0,
    totalLikes: 0,
    totalBookmarks: 0,
    totalViews: 0
  });

  useEffect(() => {
    loadFeaturedPicks();
  }, []);

  const loadFeaturedPicks = () => {
    const mockPicks = [
      {
        id: 1,
        position: 1,
        postId: 'post001',
        postTitle: '最新のトレンドメイク',
        thumbnail: 'https://images.unsplash.com/photo-1560066984-138dadb4c035',
        userName: '田中花子',
        likes: 1250,
        bookmarks: 450,
        views: 8500,
        addedDate: '2024-01-20'
      },
      {
        id: 2,
        position: 2,
        postId: 'post002',
        postTitle: 'ヘアケアルーティン',
        thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e',
        userName: '佐藤美咲',
        likes: 980,
        bookmarks: 320,
        views: 6800,
        addedDate: '2024-01-19'
      },
      {
        id: 3,
        position: 3,
        postId: 'post003',
        postTitle: 'スキンケアの基本',
        thumbnail: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9',
        userName: '鈴木あい',
        likes: 750,
        bookmarks: 250,
        views: 5200,
        addedDate: '2024-01-18'
      }
    ];

    setFeaturedPicks(mockPicks);

    setStats({
      total: mockPicks.length,
      totalLikes: mockPicks.reduce((sum, pick) => sum + pick.likes, 0),
      totalBookmarks: mockPicks.reduce((sum, pick) => sum + pick.bookmarks, 0),
      totalViews: mockPicks.reduce((sum, pick) => sum + pick.views, 0)
    });

    setLoading(false);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      loadFeaturedPicks();
      setIsRefreshing(false);
    }, 1000);
  };

  const handleDelete = (id) => {
    if (window.confirm('この投稿を運営Pick UPから削除しますか？')) {
      setFeaturedPicks(prev => prev.filter(pick => pick.id !== id));
    }
  };

  if (loading) {
    return <AdminLoadingState message="運営Pick UPデータを読み込み中..." />;
  }

  return (
    <AdminPageContainer>
      <AdminPageHeader
        title="運営Pick UP管理"
        description="ホーム画面に表示される注目投稿を管理"
        icon={Star}
        actions={
          <>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
              data-testid="button-refresh"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="font-medium">更新</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl text-white hover:from-pink-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
              data-testid="button-add-pickup"
            >
              <Plus className="w-4 h-4" />
              <span className="font-medium">投稿を追加</span>
            </motion.button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStatsCard
          title="掲載中の投稿"
          value={<AnimatedNumber value={stats.total} />}
          icon={Star}
          color="pink"
        />
        <AdminStatsCard
          title="総いいね数"
          value={<AnimatedNumber value={stats.totalLikes} />}
          icon={Heart}
          color="red"
        />
        <AdminStatsCard
          title="総保存数"
          value={<AnimatedNumber value={stats.totalBookmarks} />}
          icon={Bookmark}
          color="blue"
        />
        <AdminStatsCard
          title="総閲覧数"
          value={<AnimatedNumber value={stats.totalViews} />}
          icon={TrendingUp}
          color="green"
        />
      </div>

      <AdminContentCard title="掲載中の投稿">
        {featuredPicks.length > 0 ? (
          <div className="space-y-3">
            {featuredPicks.map((pick, index) => (
              <motion.div
                key={pick.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-pink-50 transition-colors group"
                data-testid={`pickup-item-${pick.id}`}
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-lg overflow-hidden relative shadow-md">
                    <img
                      src={pick.thumbnail}
                      alt={pick.postTitle}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1 left-1 bg-gradient-to-br from-pink-500 to-pink-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg">
                      {pick.position}
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate mb-1">
                    {pick.postTitle}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-600">{pick.userName}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4 text-red-500" />
                      {pick.likes.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bookmark className="w-4 h-4 text-blue-500" />
                      {pick.bookmarks.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      {pick.views.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 text-gray-400 hover:text-pink-600 transition-colors cursor-move"
                    data-testid={`button-reorder-${pick.id}`}
                  >
                    <GripVertical className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                    data-testid={`button-view-${pick.id}`}
                  >
                    <Eye className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDelete(pick.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    data-testid={`button-delete-${pick.id}`}
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <AdminEmptyState
            icon={Star}
            title="運営Pick UPに投稿が登録されていません"
            description="投稿を追加ボタンから最初の投稿を追加してください"
          />
        )}
      </AdminContentCard>
    </AdminPageContainer>
  );
}
