import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Eye, TrendingUp, Clock, Flame } from 'lucide-react';
import Header from '../../Header/Header';
import RecommendedGenres from '../RecommendedGenres';
import Ranking from '../RomanticRanking';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [contentTab, setContentTab] = useState('recommended');
    const [likedItems, setLikedItems] = useState(new Set());
    const navigate = useNavigate();

    const handleNavigation = (path) => {
        console.log('Navigation clicked:', path);
        setActiveTab(path);
    };

    const toggleLike = (id) => {
        const newLiked = new Set(likedItems);
        if (newLiked.has(id)) {
            newLiked.delete(id);
        } else {
            newLiked.add(id);
        }
        setLikedItems(newLiked);
    };

    // サンプルの投稿データ
    const samplePosts = [
        {
            id: 1,
            image: '/logo.webp',
            likes: 1234,
            comments: 89,
            views: 5678,
            creator: {
                name: 'クリエイター1',
                avatar: '/logo192.png',
            },
            title: '素敵な投稿タイトル',
        },
        {
            id: 2,
            image: '/logo.webp',
            likes: 2345,
            comments: 156,
            views: 8901,
            creator: {
                name: 'クリエイター2',
                avatar: '/logo192.png',
            },
            title: '魅力的なコンテンツ',
        },
        {
            id: 3,
            image: '/logo.webp',
            likes: 890,
            comments: 45,
            views: 3456,
            creator: {
                name: 'クリエイター3',
                avatar: '/logo192.png',
            },
            title: '注目の投稿',
        },
        {
            id: 4,
            image: '/logo.webp',
            likes: 3456,
            comments: 234,
            views: 12345,
            creator: {
                name: 'クリエイター4',
                avatar: '/logo192.png',
            },
            title: '人気のコンテンツ',
        },
        {
            id: 5,
            image: '/logo.webp',
            likes: 567,
            comments: 34,
            views: 2345,
            creator: {
                name: 'クリエイター5',
                avatar: '/logo192.png',
            },
            title: '新着投稿',
        },
        {
            id: 6,
            image: '/logo.webp',
            likes: 4567,
            comments: 345,
            views: 15678,
            creator: {
                name: 'クリエイター6',
                avatar: '/logo192.png',
            },
            title: 'トレンド投稿',
        },
    ];

    const contentTabs = [
        { id: 'recommended', label: 'おすすめ', icon: Flame },
        { id: 'new', label: '新着', icon: Clock },
        { id: 'trending', label: 'トレンド', icon: TrendingUp },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Fixed Header */}
            <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
                <Header />
            </div>

            {/* Main Content */}
            <div className="pt-20 pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                        {/* Left Content - Posts */}
                        <div className="lg:col-span-8">
                            {/* Content Tabs */}
                            <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
                                <div className="flex border-b">
                                    {contentTabs.map((tab) => {
                                        const Icon = tab.icon;
                                        return (
                                            <button
                                                key={tab.id}
                                                data-testid={`tab-${tab.id}`}
                                                onClick={() => setContentTab(tab.id)}
                                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                                                    contentTab === tab.id
                                                        ? 'text-pink-600 border-b-2 border-pink-600 bg-pink-50'
                                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                                }`}
                                            >
                                                <Icon className="w-4 h-4" />
                                                {tab.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Posts Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {samplePosts.map((post, index) => (
                                    <motion.div
                                        key={post.id}
                                        data-testid={`post-card-${post.id}`}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                                        onClick={() => navigate(`/post/${post.id}`)}
                                    >
                                        {/* Post Image */}
                                        <div className="relative aspect-square bg-gradient-to-br from-pink-100 to-purple-100">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-contain p-8"
                                            />
                                            {/* Like Button Overlay */}
                                            <button
                                                data-testid={`like-button-${post.id}`}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleLike(post.id);
                                                }}
                                                className="absolute top-2 right-2 p-2 bg-black/30 backdrop-blur-sm rounded-full hover:bg-black/50 transition-colors"
                                            >
                                                <Heart
                                                    className={`w-4 h-4 ${
                                                        likedItems.has(post.id)
                                                            ? 'fill-pink-500 text-pink-500'
                                                            : 'text-white'
                                                    }`}
                                                />
                                            </button>
                                        </div>

                                        {/* Post Info */}
                                        <div className="p-3">
                                            {/* Stats */}
                                            <div className="flex items-center gap-3 text-xs text-gray-600 mb-2">
                                                <div className="flex items-center gap-1">
                                                    <Heart className="w-3.5 h-3.5" />
                                                    <span>{post.likes.toLocaleString()}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <MessageCircle className="w-3.5 h-3.5" />
                                                    <span>{post.comments}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Eye className="w-3.5 h-3.5" />
                                                    <span>{post.views.toLocaleString()}</span>
                                                </div>
                                            </div>

                                            {/* Creator Info */}
                                            <div className="flex items-center gap-2">
                                                <img
                                                    src={post.creator.avatar}
                                                    alt={post.creator.name}
                                                    className="w-6 h-6 rounded-full object-cover"
                                                />
                                                <span className="text-sm font-medium text-gray-800 truncate">
                                                    {post.creator.name}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* おすすめのジャンル - モバイルでは下に表示 */}
                            <div className="lg:hidden">
                                <RecommendedGenres likedItems={likedItems} toggleLike={toggleLike} />
                            </div>
                        </div>

                        {/* Right Sidebar - Desktop Only */}
                        <div className="hidden lg:block lg:col-span-4">
                            <div className="sticky top-24">
                                {/* おすすめのジャンル */}
                                <RecommendedGenres likedItems={likedItems} toggleLike={toggleLike} />
                                
                                {/* ランキング */}
                                <div className="mt-6">
                                    <Ranking />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <BottomNavigationWithCreator activeTab={activeTab} handleNavigation={handleNavigation} />
        </div>
    );
};

export default Home;
