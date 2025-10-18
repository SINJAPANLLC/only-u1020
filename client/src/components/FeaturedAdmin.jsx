import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Bookmark, Users } from 'lucide-react';
import { t } from 'i18next';

const FeaturedAdminPage = () => {
    const [likedPosts, setLikedPosts] = useState(new Set());
    const [bookmarkedPosts, setBookmarkedPosts] = useState(new Set());
    const [followedUsers, setFollowedUsers] = useState(new Set());

    // サムネイル画像
    const thumbnailImages = [
        '/genre-1.png',
        '/genre-2.png',
        '/genre-3.png',
    ];

    const featuredPosts = [
        {
            id: 1,
            title: "Boing boing",
            duration: "00:06",
            user: {
                name: "Sakura",
                avatar: "/logo192.png",
                timeAgo: "3 days ago"
            },
            likes: 32,
            bookmarks: 19,
            isNew: true
        },
        {
            id: 2,
            title: "After groping her I-cup breasts with their lewdly huge areolas and interviewing her...",
            duration: "49:30",
            user: {
                name: "Big Breasts Academy",
                avatar: "/logo192.png",
                timeAgo: "1 day ago"
            },
            likes: 11,
            bookmarks: 11,
            isNew: false
        },
        {
            id: 3,
            title: "Obon Limited!! Giveaway!! [Please read carefully to the end] Special price.",
            duration: "Limited",
            user: {
                name: "Yoga Teacher",
                avatar: "/logo192.png",
                timeAgo: "2 days ago"
            },
            likes: 57,
            bookmarks: 50,
            isNew: true
        },
        {
            id: 4,
            title: "A short elementary school teacher with big tits came to the room, so I hugged he...",
            duration: "26:31",
            user: {
                name: "Kei",
                avatar: "/logo192.png",
                timeAgo: "1 month ago"
            },
            likes: 111,
            bookmarks: 111,
            isNew: false
        }
    ];

    const featuredUsers = [
        {
            id: 1,
            name: "軟派(ナンパ)TOKYO",
            avatar: "/logo192.png",
            followers: "12.5K",
            posts: 245,
            isVerified: true,
            isNew: true
        },
        {
            id: 2,
            name: "じじのハメ撮り",
            avatar: "/logo192.png",
            followers: "8.3K",
            posts: 189,
            isVerified: true,
            isNew: false
        },
        {
            id: 3,
            name: "一緒に働きませんか？",
            avatar: "/logo192.png",
            followers: "15.2K",
            posts: 320,
            isVerified: true,
            isNew: true
        },
        {
            id: 4,
            name: "白豚",
            avatar: "/logo192.png",
            followers: "6.8K",
            posts: 156,
            isVerified: false,
            isNew: false
        }
    ];

    const toggleLike = (postId) => {
        setLikedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
            } else {
                newSet.add(postId);
            }
            return newSet;
        });
    };

    const toggleBookmark = (postId) => {
        setBookmarkedPosts(prev => {
            const newSet = new Set(prev);
            if (newSet.has(postId)) {
                newSet.delete(postId);
            } else {
                newSet.add(postId);
            }
            return newSet;
        });
    };

    const toggleFollow = (userId) => {
        setFollowedUsers(prev => {
            const newSet = new Set(prev);
            if (newSet.has(userId)) {
                newSet.delete(userId);
            } else {
                newSet.add(userId);
            }
            return newSet;
        });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    return (
        <div className="mb-12">
            {/* 運営Pickup投稿セクション */}
            <div className="mb-8">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-pink-500" />
                    {t('featuredAdmin.header')}
                </h2>

                {/* Posts Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 gap-4"
                >
                    {featuredPosts.map((post, index) => {
                        const thumbnailUrl = thumbnailImages[index % thumbnailImages.length];
                        
                        return (
                            <motion.div
                                key={post.id}
                                variants={itemVariants}
                                whileHover={{ y: -4 }}
                                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
                                data-testid={`featured-card-${post.id}`}
                            >
                                {/* サムネイル */}
                                <div className="relative aspect-square overflow-hidden">
                                    <img
                                        src={thumbnailUrl}
                                        alt={post.title}
                                        className="w-full h-full object-cover"
                                    />
                                    
                                    {/* ランキングバッジ */}
                                    <div className="absolute top-2 left-2 w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                                        <span className="text-white font-bold text-sm">{index + 1}</span>
                                    </div>
                                    
                                    {/* NEWバッジ */}
                                    {post.isNew && (
                                        <div className="absolute top-2 right-2 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                            NEW
                                        </div>
                                    )}
                                    
                                    {/* 動画時間 */}
                                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                                        {post.duration}
                                    </div>
                                </div>

                                {/* カード情報 */}
                                <div className="p-3">
                                    {/* タイトル */}
                                    <h3 className="text-sm font-medium line-clamp-2 mb-2 text-gray-800 leading-snug">
                                        {post.title}
                                    </h3>

                                    {/* クリエイター情報 */}
                                    <div className="flex items-center mb-2">
                                        <img
                                            src={post.user.avatar}
                                            alt={post.user.name}
                                            className="w-6 h-6 rounded-full mr-2 object-cover"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs text-gray-600 truncate">{post.user.name}</p>
                                            <p className="text-xs text-gray-400">{post.user.timeAgo}</p>
                                        </div>
                                    </div>

                                    {/* 統計情報 */}
                                    <div className="flex items-center gap-3 text-xs">
                                        <button 
                                            className="flex items-center gap-1 hover:bg-gray-50 p-1 rounded transition-colors"
                                            onClick={() => toggleLike(post.id)}
                                            data-testid={`like-button-${post.id}`}
                                        >
                                            <Heart 
                                                className={`w-4 h-4 ${likedPosts.has(post.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`}
                                            />
                                            <span className="text-gray-600">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                                        </button>
                                        <button 
                                            className="flex items-center gap-1 hover:bg-gray-50 p-1 rounded transition-colors"
                                            onClick={() => toggleBookmark(post.id)}
                                            data-testid={`save-button-${post.id}`}
                                        >
                                            <Bookmark 
                                                className={`w-4 h-4 ${bookmarkedPosts.has(post.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`}
                                            />
                                            <span className="text-gray-600">{post.bookmarks + (bookmarkedPosts.has(post.id) ? 1 : 0)}</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>

            {/* ユーザーカードセクション */}
            <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-pink-500" />
                    注目のクリエイター
                </h2>

                {/* Users Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 gap-4"
                >
                    {featuredUsers.map((user, index) => {
                        const thumbnailUrl = thumbnailImages[index % thumbnailImages.length];
                        
                        return (
                            <motion.div
                                key={user.id}
                                variants={itemVariants}
                                whileHover={{ y: -4 }}
                                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
                                data-testid={`user-card-${user.id}`}
                            >
                                {/* カバー画像 */}
                                <div className="relative aspect-square overflow-hidden">
                                    <img
                                        src={thumbnailUrl}
                                        alt={user.name}
                                        className="w-full h-full object-cover"
                                    />
                                    
                                    {/* ランキングバッジ */}
                                    <div className="absolute top-2 left-2 w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                                        <span className="text-white font-bold text-sm">{index + 1}</span>
                                    </div>
                                    
                                    {/* NEWバッジ */}
                                    {user.isNew && (
                                        <div className="absolute top-2 right-2 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                            NEW
                                        </div>
                                    )}
                                </div>

                                {/* ユーザー情報 */}
                                <div className="p-3">
                                    {/* アバターと名前 */}
                                    <div className="flex items-center mb-2">
                                        <img
                                            src={user.avatar}
                                            alt={user.name}
                                            className="w-10 h-10 rounded-full mr-2 object-cover border-2 border-pink-200"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-800 truncate flex items-center">
                                                {user.name}
                                                {user.isVerified && (
                                                    <span className="ml-1 text-pink-500">✓</span>
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    {/* 統計情報 */}
                                    <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                                        <span>{user.followers} フォロワー</span>
                                        <span>{user.posts} 投稿</span>
                                    </div>

                                    {/* フォローボタン */}
                                    <button
                                        onClick={() => toggleFollow(user.id)}
                                        className={`w-full py-2 rounded-lg text-xs font-medium transition-colors ${
                                            followedUsers.has(user.id)
                                                ? 'bg-gray-200 text-gray-700'
                                                : 'bg-gradient-to-r from-pink-400 to-pink-600 text-white'
                                        }`}
                                        data-testid={`follow-button-${user.id}`}
                                    >
                                        {followedUsers.has(user.id) ? 'フォロー中' : 'フォロー'}
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </div>
    );
};

export default FeaturedAdminPage;
