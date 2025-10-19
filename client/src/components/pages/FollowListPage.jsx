import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Users, 
  Search,
  UserMinus,
  Crown,
  CheckCircle,
  Sparkles,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';

const FollowListPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const [followList] = useState([
    {
      id: 1,
      name: 'あやか',
      username: '@ayaka_creator',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      followers: 12500,
      isVerified: true,
      isFollowing: true,
      followedAt: '2024-01-15',
      lastActive: '2時間前',
      bio: '毎日楽しい配信をお届けします♪',
      tags: ['コスプレ', 'ゲーム', 'アニメ']
    },
    {
      id: 2,
      name: 'みく',
      username: '@miku_chan',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      followers: 8900,
      isVerified: false,
      isFollowing: true,
      followedAt: '2024-01-10',
      lastActive: '1日前',
      bio: 'アートと音楽が好きです',
      tags: ['アート', '音楽', 'ライブ']
    },
    {
      id: 3,
      name: 'さくら',
      username: '@sakura_official',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
      followers: 25600,
      isVerified: true,
      isFollowing: true,
      followedAt: '2024-01-05',
      lastActive: '30分前',
      bio: 'ファッションと美容の情報を発信中',
      tags: ['ファッション', '美容', 'ライフスタイル']
    }
  ]);

  const handleUnfollow = (userId) => {
    console.log('Unfollow user:', userId);
    alert('フォローを解除しました');
  };

  const filteredList = followList.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg"
      >
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)} 
          className="text-white mr-4 p-2 hover:bg-white/20 rounded-full transition-colors"
          data-testid="button-back"
        >
          <ArrowLeft size={24} />
        </motion.button>
        <div className="flex items-center">
          <motion.div
            animate={{ 
              y: [0, -5, 0],
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Users className="w-7 h-7 text-white mr-3" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">フォロー中</h1>
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-4 shadow-xl border-2 border-pink-100"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ユーザーを検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-pink-100 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent font-semibold"
              data-testid="input-search"
            />
          </div>
        </motion.div>

        {/* Follow List */}
        <AnimatePresence>
          {filteredList.length > 0 ? (
            <div className="space-y-4">
              {filteredList.map((user, index) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="bg-white border-2 border-pink-100 rounded-2xl p-5 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <motion.div
                        animate={{ 
                          y: [0, -3, 0],
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2
                        }}
                        className="relative"
                      >
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-pink-200 shadow-md"
                        />
                        {user.isVerified && (
                          <motion.div
                            animate={{ 
                              rotate: [0, 10, -10, 0],
                            }}
                            transition={{ 
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white"
                          >
                            <CheckCircle className="w-4 h-4 text-white" />
                          </motion.div>
                        )}
                      </motion.div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-bold text-lg text-gray-900">{user.name}</h3>
                          {user.isVerified && (
                            <Crown className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-500 font-medium">{user.username}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-sm font-semibold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
                            {user.followers.toLocaleString()}フォロワー
                          </span>
                          <span className="text-xs text-gray-400">• {user.lastActive}</span>
                        </div>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleUnfollow(user.id)}
                      className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl hover:from-gray-200 hover:to-gray-300 transition-all flex items-center space-x-2 font-bold shadow-md"
                      data-testid={`button-unfollow-${user.id}`}
                    >
                      <UserMinus className="w-4 h-4" />
                      <span>解除</span>
                    </motion.button>
                  </div>
                  
                  {user.bio && (
                    <p className="mt-3 text-sm text-gray-700 leading-relaxed font-medium">{user.bio}</p>
                  )}
                  
                  {user.tags && user.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {user.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tagIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 + tagIndex * 0.05 }}
                          whileHover={{ scale: 1.1 }}
                          className="px-3 py-1 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 text-xs font-bold rounded-full border border-pink-200"
                        >
                          #{tag}
                        </motion.span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white rounded-2xl border-2 border-pink-100 shadow-lg"
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Users className="w-20 h-20 text-pink-300 mx-auto mb-6" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">フォロー中のユーザーがいません</h3>
              <p className="text-gray-500">興味のあるユーザーをフォローしてみましょう</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNavigationWithCreator active="account" />
    </div>
  );
};

export default FollowListPage;
