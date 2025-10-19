import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import {
  Star,
  Plus,
  Trash2,
  GripVertical,
  Search,
  X,
  Heart,
  Bookmark,
  Clock,
  User,
  TrendingUp
} from 'lucide-react';

const FeaturedPickupManagement = () => {
  const [featuredPickups, setFeaturedPickups] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isReordering, setIsReordering] = useState(false);

  // Load featured pickups
  useEffect(() => {
    loadFeaturedPickups();
    loadAllPosts();
  }, []);

  const loadFeaturedPickups = async () => {
    try {
      const response = await fetch('/api/featured-pickup');
      const data = await response.json();
      setFeaturedPickups(data);
    } catch (error) {
      console.error('Error loading featured pickups:', error);
    }
  };

  const loadAllPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      const posts = await response.json();
      
      // Add views property (mock data for now)
      const postsWithViews = posts.map((post) => ({
        ...post,
        views: Math.floor(Math.random() * 10000) + 500
      }));
      
      setAllPosts(postsWithViews);
    } catch (error) {
      console.error('Error loading posts:', error);
      setAllPosts([]);
    }
  };

  const handleAddPickup = async () => {
    if (!selectedPost) return;

    try {
      const response = await fetch('/api/featured-pickup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId: selectedPost.id })
      });

      if (response.ok) {
        await loadFeaturedPickups();
        setShowAddModal(false);
        setSelectedPost(null);
        setSearchTerm('');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to add post to featured pickup');
      }
    } catch (error) {
      console.error('Error adding featured pickup:', error);
      alert('Failed to add post to featured pickup');
    }
  };

  const handleDeletePickup = async (id) => {
    if (!confirm('この投稿を運営Pick UPから削除しますか？')) return;

    try {
      const response = await fetch(`/api/featured-pickup/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        await loadFeaturedPickups();
      }
    } catch (error) {
      console.error('Error deleting featured pickup:', error);
    }
  };

  const handleReorder = async (newOrder) => {
    setFeaturedPickups(newOrder);

    try {
      await fetch('/api/featured-pickup/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pickupIds: newOrder.map(p => p.id) })
      });
    } catch (error) {
      console.error('Error reordering featured pickups:', error);
      await loadFeaturedPickups(); // Reload on error
    }
  };

  // Get post details for each featured pickup
  const getFeaturedPostsWithDetails = () => {
    return featuredPickups.map(pickup => {
      // If pickup already has post details (from API), use it
      if (pickup.post) {
        return pickup;
      }
      // Otherwise, find it in allPosts
      const post = allPosts.find(p => p.id === pickup.postId);
      return { ...pickup, post };
    }).filter(item => item.post); // Filter out any missing posts
  };

  // Filter posts for adding
  const filteredPosts = allPosts.filter(post => {
    const isAlreadyFeatured = featuredPickups.some(p => p.postId === post.id);
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.userName.toLowerCase().includes(searchTerm.toLowerCase());
    return !isAlreadyFeatured && matchesSearch;
  });

  const featuredPostsWithDetails = getFeaturedPostsWithDetails();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600 shadow-lg">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">運営Pick UP管理</h1>
              <p className="text-sm text-gray-600">ホーム画面に表示される注目投稿を管理</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg hover:from-pink-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
            data-testid="button-add-pickup"
          >
            <Plus className="w-5 h-5" />
            投稿を追加
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">掲載中の投稿</p>
              <p className="text-3xl font-bold text-pink-600">{featuredPickups.length}</p>
            </div>
            <div className="p-3 bg-pink-100 rounded-lg">
              <Star className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">総いいね数</p>
              <p className="text-3xl font-bold text-pink-600">
                {featuredPostsWithDetails.reduce((sum, item) => sum + (item.post?.likes || 0), 0)}
              </p>
            </div>
            <div className="p-3 bg-pink-100 rounded-lg">
              <Heart className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">総保存数</p>
              <p className="text-3xl font-bold text-pink-600">
                {featuredPostsWithDetails.reduce((sum, item) => sum + (item.post?.bookmarks || 0), 0)}
              </p>
            </div>
            <div className="p-3 bg-pink-100 rounded-lg">
              <Bookmark className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Reorder Toggle */}
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setIsReordering(!isReordering)}
          className={`px-4 py-2 rounded-lg transition-all ${
            isReordering
              ? 'bg-pink-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          data-testid="button-toggle-reorder"
        >
          <GripVertical className="w-5 h-5 inline mr-2" />
          {isReordering ? '並び替えを完了' : '並び替えモード'}
        </button>
      </div>

      {/* Featured Pickups List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            掲載中の投稿 ({featuredPostsWithDetails.length})
          </h2>

          {featuredPostsWithDetails.length === 0 ? (
            <div className="text-center py-12">
              <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">運営Pick UPに投稿が登録されていません</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-4 text-pink-600 hover:text-pink-700 font-medium"
                data-testid="button-add-first-pickup"
              >
                最初の投稿を追加
              </button>
            </div>
          ) : isReordering ? (
            <Reorder.Group axis="y" values={featuredPickups} onReorder={handleReorder}>
              {featuredPostsWithDetails.map((item) => (
                <Reorder.Item key={item.id} value={item}>
                  <motion.div
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg mb-3 cursor-move hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.01 }}
                    data-testid={`pickup-item-${item.id}`}
                  >
                    <GripVertical className="w-6 h-6 text-gray-400" />
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.post.thumbnail}
                        alt={item.post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 truncate">{item.post.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {item.post.userName}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {item.post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <Bookmark className="w-4 h-4" />
                          {item.post.bookmarks}
                        </span>
                      </div>
                    </div>
                    <div className="text-center px-4">
                      <div className="text-2xl font-bold text-pink-600">#{item.position}</div>
                      <div className="text-xs text-gray-500">表示順</div>
                    </div>
                  </motion.div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          ) : (
            <div className="space-y-3">
              {featuredPostsWithDetails.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  data-testid={`pickup-item-${item.id}`}
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 relative">
                    <img
                      src={item.post.thumbnail}
                      alt={item.post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1 left-1 bg-gradient-to-br from-pink-500 to-pink-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                      {item.position}
                    </div>
                    {item.post.isNew && (
                      <div className="absolute top-1 right-1 bg-gradient-to-r from-pink-500 to-pink-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        NEW
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate mb-1">{item.post.title}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        src={item.post.userAvatar}
                        alt={item.post.userName}
                        className="w-5 h-5 rounded-full"
                      />
                      <span className="text-sm text-gray-600">{item.post.userName}</span>
                      <span className="text-sm text-gray-400">
                        {item.post.userFollowers?.toLocaleString()} フォロワー
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {item.post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bookmark className="w-4 h-4" />
                        {item.post.bookmarks}
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {item.post.views?.toLocaleString()} 回視聴
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {item.post.duration}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeletePickup(item.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    data-testid={`button-delete-${item.id}`}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Post Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-lg max-w-3xl w-full max-h-[80vh] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              data-testid="modal-add-pickup"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">投稿を追加</h2>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    data-testid="button-close-modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Search */}
                <div className="mt-4 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="投稿タイトルまたはユーザー名で検索..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    data-testid="input-search-posts"
                  />
                </div>
              </div>

              <div className="p-6 overflow-y-auto max-h-[calc(80vh-200px)]">
                <div className="grid grid-cols-1 gap-3">
                  {filteredPosts.map((post) => (
                    <motion.div
                      key={post.id}
                      whileHover={{ scale: 1.01 }}
                      className={`flex items-center gap-4 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedPost?.id === post.id
                          ? 'border-pink-500 bg-pink-50'
                          : 'border-gray-200 hover:border-pink-300 bg-white'
                      }`}
                      onClick={() => setSelectedPost(post)}
                      data-testid={`post-option-${post.id}`}
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={post.thumbnail}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{post.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <img
                            src={post.userAvatar}
                            alt={post.userName}
                            className="w-4 h-4 rounded-full"
                          />
                          <span className="text-sm text-gray-600">{post.userName}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {post.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <Bookmark className="w-3 h-3" />
                            {post.bookmarks}
                          </span>
                          <span>{post.duration}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {filteredPosts.length === 0 && (
                  <div className="text-center py-12">
                    <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">投稿が見つかりません</p>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setSelectedPost(null);
                    setSearchTerm('');
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  data-testid="button-cancel-add"
                >
                  キャンセル
                </button>
                <button
                  onClick={handleAddPickup}
                  disabled={!selectedPost}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    selectedPost
                      ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  data-testid="button-confirm-add"
                >
                  追加
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeaturedPickupManagement;
