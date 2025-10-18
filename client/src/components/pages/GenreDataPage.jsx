import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, Video, Image as ImageIcon, Heart, Bookmark, Sparkles } from 'lucide-react';
import BottomNavigation from '../BottomNavigation';
import { useUserInteractions } from '../../hooks/useUserInteractions';
import { useUserStats } from '../../context/UserStatsContext';

export const genreData = [
    { name: '運営Pik UP', count: '410,177 posts', color: 'from-pink-500 to-purple-600' },
    { name: 'ハメ撮り', count: '147,577 posts', color: 'from-purple-500 to-indigo-600' },
    { name: 'オナニー', count: '104,474 posts', color: 'from-red-500 to-pink-600' },
    { name: 'フェラチオ', count: '96,852 posts', color: 'from-orange-500 to-red-600' },
    { name: '複数プレイ', count: '83,925 posts', color: 'from-green-500 to-teal-600' },
    { name: '人妻', count: '72,199 posts', color: 'from-blue-500 to-purple-600' },
    { name: '潮吹き', count: '65,989 posts', color: 'from-pink-500 to-red-600' },
    { name: 'アブノーマル', count: '60,114 posts', color: 'from-purple-500 to-pink-600' }
];

const GenrePage = () => {
    const { genreName } = useParams();
    const navigate = useNavigate();
    const { likedPosts, savedPosts, toggleLike, toggleSave, isLiked, isSaved, loading, error } = useUserInteractions();
    const { updateLikedCount, updateSavedCount } = useUserStats();

    const [activeGenre, setActiveGenre] = useState(genreName ? decodeURIComponent(genreName) : '運営Pik UP');
    const [localLikedPosts, setLocalLikedPosts] = useState(new Set());
    const [localSavedPosts, setLocalSavedPosts] = useState(new Set());
    
    // ジャンル名を取得する関数
    const getGenreDisplayName = () => {
        if (activeGenre && activeGenre !== 'undefined') {
            return activeGenre;
        }
        // genreDataから最初のジャンル名を取得
        return genreData[0]?.name || 'ジャンル';
    };

    // クリック機能
    const handleVideoClick = (post) => {
        navigate(`/video/${post.id}`);
    };

    const handleAccountClick = (post) => {
        navigate(`/profile/${post.user.id}`);
    };

    const handleLikeClick = (postId, e) => {
        e.stopPropagation();
        console.log('Like clicked for post:', postId);
        const wasLiked = localLikedPosts.has(postId);
        
        setLocalLikedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
                console.log('Removed like from local state');
                updateLikedCount(-1); // 統計を減らす
            } else {
                newSet.add(postId);
                console.log('Added like to local state');
                updateLikedCount(1); // 統計を増やす
            }
            return newSet;
        });
        
        // 非同期でFirebaseにも保存
        toggleLike(postId).catch(error => {
            console.error('Error toggling like:', error);
            // エラーの場合は統計を元に戻す
            updateLikedCount(wasLiked ? 1 : -1);
        });
    };

    const handleSaveClick = (postId, e) => {
        e.stopPropagation();
        console.log('Save clicked for post:', postId);
        const wasSaved = localSavedPosts.has(postId);
        
        setLocalSavedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
                console.log('Removed save from local state');
                updateSavedCount(-1); // 統計を減らす
            } else {
                newSet.add(postId);
                console.log('Added save to local state');
                updateSavedCount(1); // 統計を増やす
            }
            return newSet;
        });
        
        // 非同期でFirebaseにも保存
        toggleSave(postId).catch(error => {
            console.error('Error toggling save:', error);
            // エラーの場合は統計を元に戻す
            updateSavedCount(wasSaved ? 1 : -1);
        });
    };

    useEffect(() => {
        if (genreName) {
            setActiveGenre(decodeURIComponent(genreName));
        }
    }, [genreName]);

    const handleNavigation = (path) => {
        if (path === 'home') navigate('/');
        else if (path === 'feed') navigate('/feed');
        else if (path === 'messages') navigate('/messages');
        else if (path === 'ranking') navigate('/rankingpage');
        else if (path === 'account') navigate('/account');
        else navigate('/');
    };

    // Sample posts data - replace with your actual data
    const posts = [
        {
            id: 1,
            title: '🎁天公開映像プレゼント企画開催中🎁※3日間限定【本編無料】テンパで...',
            author: 'クリエイター名',
            likes: 125,
            bookmarks: 101,
            timeAgo: '1 day ago',
            type: 'video',
            user: {
                id: 'creator_1',
                name: 'クリエイター名',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
            }
        },
        {
            id: 2,
            title: 'かほちゃん、🐻が見える動画です☆ えろうな体操服を見つけたのでお着...',
            author: '別のクリエイター',
            likes: 141,
            bookmarks: 54,
            timeAgo: '1 day ago',
            type: 'image',
            user: {
                id: 'creator_2',
                name: '別のクリエイター',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616c933448c?w=150&h=150&fit=crop&crop=face'
            }
        },
        {
            id: 3,
            title: 'サンプル動画投稿 3',
            author: 'クリエイター 3',
            likes: 89,
            bookmarks: 67,
            timeAgo: '2 days ago',
            type: 'video',
            user: {
                id: 'creator_3',
                name: 'クリエイター 3',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
            }
        },
        {
            id: 4,
            title: 'サンプル画像投稿 4',
            author: 'クリエイター 4',
            likes: 203,
            bookmarks: 156,
            timeAgo: '3 days ago',
            type: 'image',
            user: {
                id: 'creator_4',
                name: 'クリエイター 4',
                avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
            }
        }
    ];

    // 投稿を人気順でソート
    const sortedPosts = [...posts].sort((a, b) => (b.likes + b.bookmarks) - (a.likes + a.bookmarks));

    return (
        <>
            <motion.div 
                className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                    <motion.button 
                        onClick={() => navigate(-1)} 
                        className="p-2 hover:bg-gradient-to-br hover:from-pink-50 hover:to-rose-50 rounded-full transition-all"
                        whileHover={{ scale: 1.1, rotate: -10 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <ArrowLeft size={20} className="text-pink-600" strokeWidth={2.5} />
                    </motion.button>
                    <div className="flex-1 mx-3">
                        <div className="relative flex items-center bg-gradient-to-r from-gray-50 to-pink-50 border-2 border-pink-200 rounded-full px-4 py-2.5 shadow-sm">
                            <motion.div
                                animate={{ 
                                    rotate: [0, 10, -10, 0],
                                    scale: [1, 1.1, 1]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <Search size={18} className="text-pink-500 mr-2" strokeWidth={2.5} />
                            </motion.div>
                            <input
                                type="text"
                                placeholder="検索キーワードを入力してください"
                                className="bg-transparent flex-1 text-sm text-gray-700 outline-none placeholder:text-gray-400 font-medium"
                                data-testid="input-genre-search"
                            />
                        </div>
                    </div>
                </div>


                {/* Content Section */}
                <div className="bg-white px-4 py-4">
                    <motion.h2 
                        className="text-lg font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent mb-4"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: [0.8, 1, 0.8], x: 0 }}
                        transition={{ opacity: { duration: 2, repeat: Infinity }, x: { duration: 0.5 } }}
                    >
                        {getGenreDisplayName()}
                    </motion.h2>


                    {/* Posts Grid */}
                    {sortedPosts.length === 0 ? (
                        <motion.div 
                            className="text-center py-12"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <motion.div 
                                className="text-6xl mb-4"
                                animate={{ 
                                    rotate: [0, 5, -5, 0],
                                    scale: [1, 1.1, 1]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <Sparkles className="mx-auto text-pink-400" size={64} strokeWidth={2} />
                            </motion.div>
                            <motion.p 
                                className="font-bold text-lg bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent"
                                animate={{ opacity: [0.7, 1, 0.7] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                このジャンルにはまだ投稿がありません
                            </motion.p>
                        </motion.div>
                           ) : (
                               <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                                   {sortedPosts.map((post, index) => (
                                   <motion.div 
                                       key={post.id} 
                                       className="bg-white rounded-xl shadow-md overflow-hidden border-2 border-pink-100"
                                       initial={{ opacity: 0, scale: 0.9 }}
                                       animate={{ opacity: 1, scale: 1 }}
                                       transition={{ delay: index * 0.05 }}
                                       whileHover={{ scale: 1.03, y: -5 }}
                                       whileTap={{ scale: 0.98 }}
                                   >
                                       {/* Thumbnail - クリックで動画ページへ */}
                                       <div 
                                           className="relative cursor-pointer overflow-hidden"
                                           onClick={() => handleVideoClick(post)}
                                       >
                                           <motion.div 
                                               className={`w-full h-40 flex items-center justify-center ${
                                                   post.type === 'video' ? 'bg-gradient-to-br from-purple-400 to-pink-500' : 'bg-gradient-to-br from-blue-400 to-indigo-500'
                                               }`}
                                               whileHover={{ scale: 1.05 }}
                                               transition={{ duration: 0.3 }}
                                           >
                                               <motion.div 
                                                   className="text-white text-center"
                                                   animate={{ 
                                                       scale: [1, 1.05, 1],
                                                       rotate: [0, 2, -2, 0]
                                                   }}
                                                   transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                                               >
                                                   {post.type === 'video' ? (
                                                       <>
                                                           <Video size={28} className="mx-auto mb-1" strokeWidth={2.5} />
                                                           <div className="text-xs font-bold">動画</div>
                                                       </>
                                                   ) : (
                                                       <>
                                                           <ImageIcon size={28} className="mx-auto mb-1" strokeWidth={2.5} />
                                                           <div className="text-xs font-bold">画像</div>
                                                       </>
                                                   )}
                                               </motion.div>
                                               {post.type === 'video' && (
                                                   <motion.div 
                                                       className="absolute bottom-2 right-2 text-white text-xs font-bold bg-gradient-to-r from-pink-500 to-pink-600 px-2 py-1 rounded-full shadow-md"
                                                       animate={{ scale: [1, 1.1, 1] }}
                                                       transition={{ duration: 2, repeat: Infinity }}
                                                   >
                                                       4:32
                                                   </motion.div>
                                               )}
                                           </motion.div>
                                       </div>

                                       {/* Content */}
                                       <div className="p-3 bg-gradient-to-b from-white to-pink-50/30">
                                           <h3 className="text-sm font-bold mb-2 line-clamp-2 leading-tight text-gray-800">
                                               {post.title}
                                           </h3>

                                           {/* Author - クリックでプロフィールページへ */}
                                           <motion.div 
                                               className="flex items-center mb-2 cursor-pointer"
                                               onClick={() => handleAccountClick(post)}
                                               whileHover={{ x: 3 }}
                                           >
                                               <div className="relative w-5 h-5 mr-2 rounded-full overflow-hidden shadow-sm">
                                                   <motion.img
                                                       src={post.user.avatar}
                                                       alt="Author"
                                                       className="w-full h-full object-cover"
                                                       animate={{ scale: [1, 1.1, 1] }}
                                                       transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                                   />
                                               </div>
                                               <span className="text-xs font-medium text-gray-700 truncate">{post.author}</span>
                                           </motion.div>

                                           {/* Stats */}
                                           <div className="flex items-center justify-between text-xs font-medium text-gray-600">
                                               <div className="flex items-center space-x-2">
                                                   <motion.div 
                                                       className="flex items-center space-x-1 cursor-pointer hover:bg-pink-50 p-1.5 rounded-full transition-colors"
                                                       onClick={(e) => handleLikeClick(post.id, e)}
                                                       whileHover={{ scale: 1.1 }}
                                                       whileTap={{ scale: 0.9 }}
                                                   >
                                                       <Heart 
                                                           size={14} 
                                                           className={`${localLikedPosts.has(post.id) ? 'text-red-500 fill-current' : 'text-pink-500'}`}
                                                           strokeWidth={2.5}
                                                       />
                                                       <span>{post.likes}</span>
                                                   </motion.div>
                                                   <motion.div 
                                                       className="flex items-center space-x-1 cursor-pointer hover:bg-blue-50 p-1.5 rounded-full transition-colors"
                                                       onClick={(e) => handleSaveClick(post.id, e)}
                                                       whileHover={{ scale: 1.1 }}
                                                       whileTap={{ scale: 0.9 }}
                                                   >
                                                       <Bookmark 
                                                           size={14} 
                                                           className={`${localSavedPosts.has(post.id) ? 'text-blue-500 fill-current' : 'text-pink-500'}`}
                                                           strokeWidth={2.5}
                                                       />
                                                       <span>{post.bookmarks}</span>
                                                   </motion.div>
                                               </div>
                                           </div>
                                       </div>
                                   </motion.div>
                               ))}
                               </div>
                           )}
                </div>
            </motion.div>

            <BottomNavigation activeTab="Ranking" handleNavigation={handleNavigation} />
        </>
    );
};

export default GenrePage;
