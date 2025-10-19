import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ArrowLeft, 
    Share2, 
    Heart, 
    MessageCircle, 
    Play, 
    Filter, 
    ChevronDown,
    Edit3,
    CheckCircle,
    Star,
    Video,
    Image,
    Eye,
    EyeOff,
    UserPlus,
    UserMinus,
    Copy,
    ExternalLink,
    Sparkles
} from 'lucide-react';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';

const ProfilePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('posts');
    const [showRankings, setShowRankings] = useState(true);
    const [showAllPlans, setShowAllPlans] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [isFollowing, setIsFollowing] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [showPlanModal, setShowPlanModal] = useState(null);
    const [contentData, setContentData] = useState([]);

    const profileData = {
        id: id,
        name: "ミルク",
        emoji: "🍼",
        username: "@milk_av",
        bio: "Twitter: @milk_av\n\n会った女の子たちと\nOOOOOOO\nOOOOOOOOO",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616c933448c?w=150&h=150&fit=crop&crop=face",
        coverImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=200&fit=crop",
        isVerified: true,
        stats: {
            posts: 45,
            likes: 112,
            followers: 217,
            following: 117
        },
        genreRankings: [
            { genre: "美乳", rank: 342 },
            { genre: "オナニー", rank: 452 },
            { genre: "素人", rank: 2350 }
        ],
        isFollowing: isFollowing
    };

    const subscriptionPlans = [
        {
            id: 1,
            title: "ミルク 最新見放題ぶらん...",
            emoji: "🍼💕",
            price: "¥3,980/月",
            posts: 30,
            description: "ミルクのファン限定3ヶ月以内の最新動画や写真が全て見...",
            isRecommended: true
        },
        {
            id: 2,
            title: "ミルク 過去コンテンツ",
            emoji: "🍼💕",
            price: "¥1,980/月",
            posts: 16,
            description: "ミルクの3ヶ月以上前の動画や写真が見放題"
        },
        {
            id: 3,
            title: "ミルク ワンコインプライス",
            emoji: "🍼💕",
            price: "¥500/月",
            posts: 17,
            description: "ミルクを応援したい方向けプラン 愛くるしいからとりあえ..."
        }
    ];

    const initialContentData = [
        { id: 1, type: "video", duration: "1:00:18", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 2, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 3, type: "video", duration: "02:06", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 4, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 5, type: "video", duration: "02:57", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 6, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 7, type: "video", duration: "01:22", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 8, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 9, type: "video", duration: "03:04", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 10, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 11, type: "video", duration: "01:48", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 12, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 13, type: "video", duration: "02:47", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 14, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 15, type: "video", duration: "03:05", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 16, type: "image", likes: 0, comments: 1, isFree: true, isLiked: false, watermark: "MK" },
        { id: 17, type: "image", likes: 0, comments: 1, isFree: true, isLiked: true, watermark: "MK" }
    ];

    useEffect(() => {
        setContentData(initialContentData);
    }, []);

    const handleShare = async () => {
        const shareData = {
            title: `${profileData.name}のプロフィール`,
            text: `${profileData.name}のOnlyUプロフィールをチェック！`,
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(shareData.url);
                alert('プロフィールURLをクリップボードにコピーしました！');
            }
        } catch (error) {
            console.error('シェアに失敗しました:', error);
            setShowShareModal(true);
        }
    };

    const handleFollow = async () => {
        try {
            setIsFollowing(!isFollowing);
            await new Promise(resolve => setTimeout(resolve, 500));
            
            if (!isFollowing) {
                alert(`${profileData.name}をフォローしました！`);
            } else {
                alert(`${profileData.name}のフォローを解除しました。`);
            }
        } catch (error) {
            console.error('フォロー操作に失敗しました:', error);
            setIsFollowing(!isFollowing);
        }
    };

    const handleMessage = () => {
        navigate(`/messages?user=${profileData.username}`);
    };

    const handlePlanConfirm = (planId) => {
        setShowPlanModal(planId);
    };

    const handlePlanSubscribe = async (planId) => {
        try {
            const plan = subscriptionPlans.find(p => p.id === planId);
            await new Promise(resolve => setTimeout(resolve, 1000));
            alert(`${plan.title}に加入しました！`);
            setShowPlanModal(null);
        } catch (error) {
            console.error('プラン加入に失敗しました:', error);
            alert('プラン加入に失敗しました。しばらくしてからお試しください。');
        }
    };

    const handleContentLike = async (contentId) => {
        setContentData(prev => prev.map(item => {
            if (item.id === contentId) {
                return {
                    ...item,
                    isLiked: !item.isLiked,
                    likes: item.isLiked ? item.likes - 1 : item.likes + 1
                };
            }
            return item;
        }));
    };

    const handleContentClick = (contentId) => {
        const content = contentData.find(item => item.id === contentId);
        if (content.type === 'video') {
            navigate(`/video/${contentId}`);
        } else {
            navigate(`/image/${contentId}`);
        }
    };

    const handleEditProfile = () => {
        navigate('/edit-profile');
    };

    const handleFilterChange = (filter) => {
        setSelectedFilter(filter);
        let filteredData = initialContentData;
        
        if (filter === 'video') {
            filteredData = initialContentData.filter(item => item.type === 'video');
        } else if (filter === 'image') {
            filteredData = initialContentData.filter(item => item.type === 'image');
        }
        
        setContentData(filteredData);
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            alert('プロフィールURLをクリップボードにコピーしました！');
            setShowShareModal(false);
        } catch (error) {
            console.error('コピーに失敗しました:', error);
        }
    };

    const displayedPlans = showAllPlans ? subscriptionPlans : subscriptionPlans.slice(0, 3);

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 pb-20">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white sticky top-0 z-20 shadow-lg">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)} className="p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
                    <ArrowLeft size={20} />
                </motion.button>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={handleShare} className="p-2 hover:bg-white/20 rounded-full" data-testid="button-share">
                    <Share2 size={20} />
                </motion.button>
            </motion.div>

            {/* Cover Image */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="h-56 bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600 relative overflow-hidden">
                <img src={profileData.coverImage} alt="Cover" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/10 to-pink-600/30" />
                <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl" />
                <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 40, repeat: Infinity, ease: "linear", delay: 2 }} className="absolute -bottom-20 -left-20 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl" />
            </motion.div>

            {/* Profile Info */}
            <div className="px-4 pb-4 -mt-20 relative">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex items-start justify-between mb-4">
                    {/* Avatar with verification and glow */}
                    <div className="relative">
                        <motion.div animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 3, repeat: Infinity }} className="absolute inset-0 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full blur-xl opacity-50" />
                        <motion.img whileHover={{ scale: 1.05, rotate: 5 }} transition={{ type: "spring", stiffness: 300 }} src={profileData.avatar} alt={profileData.name} className="w-28 h-28 rounded-full border-4 border-white shadow-2xl relative z-10" />
                        {profileData.isVerified && (
                            <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-600 text-white rounded-full flex items-center justify-center shadow-lg z-20">
                                <CheckCircle size={20} />
                            </motion.div>
                        )}
                    </div>
                </motion.div>

                {/* Name and username Card */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="mb-4 bg-gradient-to-br from-pink-50 to-white rounded-2xl p-4 shadow-lg border-2 border-pink-100">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent flex items-center" data-testid="text-profile-name">
                        {profileData.name} {profileData.emoji}
                    </h1>
                    <p className="text-pink-500 text-sm font-medium mt-1" data-testid="text-profile-username">{profileData.username}</p>
                </motion.div>

                {/* Stats - Modern Card Design - Pink Gradient Only */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="grid grid-cols-4 gap-2 mb-4">
                    <motion.div whileHover={{ scale: 1.05, y: -2 }} className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-3 text-center shadow-md border border-pink-200">
                        <div className="font-bold text-xl bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent" data-testid="text-posts-count">{profileData.stats.posts}</div>
                        <div className="text-xs text-pink-600 font-medium mt-1">投稿</div>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05, y: -2 }} className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl p-3 text-center shadow-md border border-pink-300">
                        <div className="font-bold text-xl bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent" data-testid="text-likes-count">{profileData.stats.likes}</div>
                        <div className="text-xs text-pink-700 font-medium mt-1">いいね</div>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05, y: -2 }} className="bg-gradient-to-br from-pink-200 to-pink-300 rounded-xl p-3 text-center shadow-md border border-pink-400">
                        <div className="font-bold text-xl bg-gradient-to-r from-pink-700 to-pink-800 bg-clip-text text-transparent" data-testid="text-followers-count">{profileData.stats.followers}</div>
                        <div className="text-xs text-pink-800 font-medium mt-1">フォロワー</div>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05, y: -2 }} className="bg-gradient-to-br from-pink-300 to-pink-400 rounded-xl p-3 text-center shadow-md border border-pink-500">
                        <div className="font-bold text-xl bg-gradient-to-r from-pink-800 to-pink-900 bg-clip-text text-transparent" data-testid="text-following-count">{profileData.stats.following}</div>
                        <div className="text-xs text-pink-900 font-medium mt-1">フォロー</div>
                    </motion.div>
                </motion.div>

                {/* Bio - Elegant Card */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mb-6 bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50 rounded-2xl p-5 shadow-lg border-2 border-pink-100 relative overflow-hidden">
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-pink-200/30 rounded-full blur-2xl" />
                    <div className="relative z-10">
                        <div className="flex items-center mb-2">
                            <Sparkles className="w-4 h-4 text-pink-500 mr-2" />
                            <span className="text-xs font-bold text-pink-700">プロフィール</span>
                        </div>
                        <p className="text-pink-900 text-sm font-medium whitespace-pre-line leading-relaxed" data-testid="text-bio">{profileData.bio}</p>
                    </div>
                </motion.div>

                {/* Genre Rankings */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-5 mb-4 shadow-xl border-2 border-pink-200 relative overflow-hidden">
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 rounded-full blur-2xl" />
                    <div className="relative z-10">
                        <h3 className="font-bold text-pink-900 mb-3 text-lg flex items-center">
                            <Sparkles className="w-5 h-5 mr-2" />
                            ジャンル別ランキング(日間)
                        </h3>
                        <div className="space-y-2">
                            {profileData.genreRankings.map((item, index) => (
                                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + index * 0.05 }} className="flex justify-between items-center bg-gradient-to-r from-pink-50/80 to-pink-100/80 rounded-lg p-2">
                                    <span className="text-pink-900 font-medium" data-testid={`text-genre-${index}`}>{item.genre}</span>
                                    <span className="font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent" data-testid={`text-rank-${index}`}>{item.rank}位</span>
                                </motion.div>
                            ))}
                        </div>
                        
                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-pink-200">
                            <span className="text-sm text-pink-800 font-medium">ジャンル別ランキング(日間)を他ユーザーに表示する</span>
                            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setShowRankings(!showRankings)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${showRankings ? 'bg-gradient-to-r from-pink-500 to-pink-600' : 'bg-gradient-to-r from-pink-200 to-pink-300'}`} data-testid="button-toggle-rankings">
                                <motion.span animate={{ x: showRankings ? 20 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} className="inline-block h-4 w-4 rounded-full bg-white shadow-md" />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Subscription Plans */}
                <div className="space-y-3 mb-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.75 }} className="flex items-center mb-3">
                        <Star className="w-5 h-5 text-pink-500 mr-2" />
                        <h2 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent">サブスクリプションプラン</h2>
                    </motion.div>
                    {displayedPlans.map((plan, index) => (
                        <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + index * 0.05 }} whileHover={{ scale: 1.02, y: -3 }} className="bg-gradient-to-br from-white via-pink-50/50 to-pink-100/30 border-2 border-pink-200 rounded-2xl p-5 relative shadow-xl overflow-hidden">
                            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-pink-200/20 rounded-full blur-2xl" />
                            {plan.isRecommended && (
                                <motion.div animate={{ y: [0, -2, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -top-3 left-4 z-10">
                                    <span className="bg-gradient-to-r from-pink-500 to-pink-600 text-white text-xs px-4 py-1.5 rounded-full font-bold shadow-lg flex items-center">
                                        <Star className="w-3 h-3 mr-1" />
                                        おすすめ
                                    </span>
                                </motion.div>
                            )}
                            <div className="flex justify-between items-start relative z-10">
                                <div className="flex-1">
                                    <h4 className="font-bold text-pink-900 flex items-center mb-2 text-lg" data-testid={`text-plan-title-${plan.id}`}>
                                        <span className="bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent">{plan.title}</span> {plan.emoji}
                                    </h4>
                                    <div className="flex items-center space-x-2 mb-2">
                                        <span className="text-lg font-bold text-pink-600" data-testid={`text-plan-price-${plan.id}`}>{plan.price}</span>
                                        <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full font-bold">投稿{plan.posts}件</span>
                                    </div>
                                    <p className="text-xs text-pink-800" data-testid={`text-plan-description-${plan.id}`}>{plan.description}</p>
                                </div>
                                <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => handlePlanConfirm(plan.id)} className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold ml-4 shadow-lg hover:shadow-xl transition-shadow" data-testid={`button-plan-${plan.id}`}>
                                    確認する
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                    
                    {subscriptionPlans.length > 3 && (
                        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowAllPlans(!showAllPlans)} className="w-full text-center text-pink-700 py-3 flex items-center justify-center space-x-1 bg-gradient-to-r from-pink-50 to-pink-100 rounded-xl border-2 border-pink-100 font-medium shadow-md" data-testid="button-toggle-plans">
                            <span>すべてのプランを表示</span>
                            <motion.div animate={{ rotate: showAllPlans ? 180 : 0 }} transition={{ duration: 0.3 }}>
                                <ChevronDown size={16} />
                            </motion.div>
                        </motion.button>
                    )}
                </div>

                {/* Content Tabs */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl p-1 mb-4 shadow-md">
                    <div className="flex space-x-2">
                        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setActiveTab('posts')} className={`flex-1 pb-3 pt-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'posts' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg' : 'text-pink-600 bg-gradient-to-r from-pink-50/80 to-pink-100/80'}`} data-testid="button-tab-posts">
                            投稿
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setActiveTab('single')} className={`flex-1 pb-3 pt-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'single' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg' : 'text-pink-600 bg-gradient-to-r from-pink-50/80 to-pink-100/80'}`} data-testid="button-tab-single">
                            単品販売
                        </motion.button>
                    </div>
                </motion.div>

                {/* Filters */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="flex items-center space-x-2 mb-5 overflow-x-auto pb-2">
                    <motion.button whileHover={{ scale: 1.08, rotate: 2 }} whileTap={{ scale: 0.92 }} className="flex items-center space-x-1 bg-gradient-to-r from-pink-100 to-pink-200 text-pink-700 px-4 py-2.5 rounded-full text-sm font-bold border-2 border-pink-200 shadow-md" data-testid="button-filter-tags">
                        <Filter size={16} />
                        <span>すべてのタグ</span>
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => handleFilterChange('all')} className={`px-4 py-2.5 rounded-full text-sm font-bold transition-all shadow-md ${selectedFilter === 'all' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg' : 'bg-gradient-to-r from-pink-50 to-pink-100 text-pink-700 border-2 border-pink-100'}`} data-testid="button-filter-all">
                        All
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => handleFilterChange('video')} className={`p-2.5 rounded-full transition-all shadow-md ${selectedFilter === 'video' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg' : 'bg-gradient-to-r from-pink-50 to-pink-100 text-pink-700 border-2 border-pink-100'}`} data-testid="button-filter-video">
                        <Video size={18} />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => handleFilterChange('image')} className={`p-2.5 rounded-full transition-all shadow-md ${selectedFilter === 'image' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg' : 'bg-gradient-to-r from-pink-50 to-pink-100 text-pink-700 border-2 border-pink-100'}`} data-testid="button-filter-image">
                        <Image size={18} />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.08, rotate: -2 }} whileTap={{ scale: 0.92 }} className="flex items-center space-x-1 bg-gradient-to-r from-pink-50 to-pink-100 text-pink-700 px-4 py-2.5 rounded-full text-sm ml-auto border-2 border-pink-100 font-bold shadow-md" data-testid="button-sort">
                        <span>新しい↓</span>
                    </motion.button>
                </motion.div>

                {/* Content Grid */}
                <div className="grid grid-cols-3 gap-3">
                    {contentData.map((item, index) => (
                        <motion.div key={item.id} initial={{ opacity: 0, scale: 0.8, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 1.2 + index * 0.02, type: "spring", stiffness: 200 }} whileHover={{ scale: 1.08, y: -6, rotate: 2 }} onClick={() => handleContentClick(item.id)} className="aspect-square bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl overflow-hidden relative group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow" data-testid={`card-content-${item.id}`}>
                            <div className="w-full h-full bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600 flex items-center justify-center relative overflow-hidden">
                                <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                                <span className="text-white font-bold text-xl relative z-10">{item.id}</span>
                            </div>
                            
                            {item.isFree && (
                                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute top-2 left-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white text-xs px-3 py-1.5 rounded-xl font-bold shadow-xl border border-white/30">
                                    FREE
                                </motion.div>
                            )}
                            
                            {item.watermark && (
                                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg border border-white/20">
                                    {item.watermark}
                                </div>
                            )}
                            
                            {item.type === 'video' && item.duration && (
                                <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1 border border-white/20">
                                    <Play size={10} />
                                    <span>{item.duration}</span>
                                </div>
                            )}
                            
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-4 text-white">
                                    <div className="flex items-center space-x-1">
                                        <MessageCircle size={16} />
                                        <span className="text-xs" data-testid={`text-comments-${item.id}`}>{item.comments}</span>
                                    </div>
                                    <div className="flex items-center space-x-1 cursor-pointer" onClick={(e) => { e.stopPropagation(); handleContentLike(item.id); }} data-testid={`button-like-${item.id}`}>
                                        <Heart size={16} className={item.isLiked ? 'fill-red-500 text-red-500' : ''} />
                                        <span className="text-xs" data-testid={`text-likes-${item.id}`}>{item.likes}</span>
                                    </div>
                                </div>
                            </div>
                            
                            {item.isLiked && (
                                <div className="absolute bottom-2 left-2 bg-pink-600 text-white text-xs px-2 py-1 rounded-lg font-bold">
                                    いいね済み
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Edit Profile Button - Floating Gradient */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="fixed bottom-24 left-4 right-4 z-10">
                <motion.button whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} onClick={handleEditProfile} className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 shadow-2xl hover:shadow-pink-500/50 transition-all relative overflow-hidden" data-testid="button-edit-profile">
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
                    <Edit3 size={22} className="relative z-10" />
                    <span className="relative z-10 text-lg">プロフィールを編集</span>
                    <Sparkles size={20} className="relative z-10" />
                </motion.button>
            </motion.div>

            {/* Share Modal - Elegant Design */}
            <AnimatePresence>
                {showShareModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowShareModal(false)}>
                        <motion.div initial={{ opacity: 0, scale: 0.8, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: 50 }} transition={{ type: "spring", stiffness: 300 }} onClick={(e) => e.stopPropagation()} className="bg-gradient-to-br from-white via-pink-50/50 to-pink-100/30 rounded-3xl p-7 w-full max-w-sm shadow-2xl border-2 border-pink-100 relative overflow-hidden">
                            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-pink-200/30 rounded-full blur-2xl" />
                            <div className="relative z-10">
                                <div className="flex items-center mb-5">
                                    <Share2 className="w-6 h-6 text-pink-500 mr-3" />
                                    <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent">プロフィールをシェア</h3>
                                </div>
                                <div className="space-y-3">
                                    <motion.button whileHover={{ scale: 1.03, x: 4 }} whileTap={{ scale: 0.97 }} onClick={handleCopyLink} className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-pink-50 to-white rounded-2xl hover:bg-pink-100 transition-all border-2 border-pink-100 shadow-md" data-testid="button-copy-link">
                                        <div className="w-10 h-10 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center">
                                            <Copy size={20} className="text-pink-600" />
                                        </div>
                                        <span className="text-pink-900 font-bold">リンクをコピー</span>
                                    </motion.button>
                                    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setShowShareModal(false)} className="w-full p-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-shadow" data-testid="button-cancel-share">
                                        キャンセル
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Plan Modal - Premium Design */}
            <AnimatePresence>
                {showPlanModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowPlanModal(null)}>
                        <motion.div initial={{ opacity: 0, scale: 0.8, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: 50 }} transition={{ type: "spring", stiffness: 300 }} onClick={(e) => e.stopPropagation()} className="bg-gradient-to-br from-white via-pink-50/50 to-pink-100/30 rounded-3xl p-7 w-full max-w-sm shadow-2xl border-2 border-pink-100 relative overflow-hidden">
                            {(() => {
                                const plan = subscriptionPlans.find(p => p.id === showPlanModal);
                                return (
                                    <>
                                        <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-40 h-40 bg-pink-200/30 rounded-full blur-3xl" />
                                        <div className="relative z-10">
                                            <div className="text-center mb-6">
                                                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                                                    <Star className="w-8 h-8 text-white" />
                                                </div>
                                                <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent mb-2">{plan.title}</h3>
                                                <div className="flex items-center justify-center space-x-3 mb-3">
                                                    <span className="text-2xl font-bold text-pink-600">{plan.price}</span>
                                                    <span className="text-sm bg-pink-100 text-pink-700 px-3 py-1 rounded-full font-bold">投稿{plan.posts}件</span>
                                                </div>
                                                <div className="bg-gradient-to-br from-pink-50/70 to-white/70 backdrop-blur-sm rounded-2xl p-4 border border-pink-100">
                                                    <p className="text-sm text-pink-800 leading-relaxed">{plan.description}</p>
                                                </div>
                                            </div>
                                            <div className="flex space-x-3">
                                                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setShowPlanModal(null)} className="flex-1 p-4 bg-gradient-to-r from-pink-50 to-white border-2 border-pink-200 text-pink-700 rounded-2xl hover:bg-pink-100 transition-colors font-bold shadow-md" data-testid="button-cancel-plan">
                                                    キャンセル
                                                </motion.button>
                                                <motion.button whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => handlePlanSubscribe(plan.id)} className="flex-1 p-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all" data-testid="button-subscribe-plan">
                                                    加入する
                                                </motion.button>
                                            </div>
                                        </div>
                                    </>
                                );
                            })()}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <BottomNavigationWithCreator active="account" />
        </div>
    );
};

export default ProfilePage;
