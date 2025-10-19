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
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="h-48 bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 relative overflow-hidden">
                <img src={profileData.coverImage} alt="Cover" className="w-full h-full object-cover" />
                <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl" />
            </motion.div>

            {/* Profile Info */}
            <div className="px-4 pb-4 -mt-16 relative">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex items-start justify-between mb-4">
                    {/* Avatar with verification */}
                    <div className="relative">
                        <motion.img whileHover={{ scale: 1.05 }} src={profileData.avatar} alt={profileData.name} className="w-24 h-24 rounded-full border-4 border-white shadow-xl" />
                        {profileData.isVerified && (
                            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center">
                                <CheckCircle size={20} />
                            </motion.div>
                        )}
                    </div>
                </motion.div>

                {/* Name and username */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="mb-3">
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center" data-testid="text-profile-name">
                        {profileData.name} {profileData.emoji}
                    </h1>
                    <p className="text-gray-500 text-sm" data-testid="text-profile-username">{profileData.username}</p>
                </motion.div>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex space-x-6 mb-4">
                    <div>
                        <span className="font-bold text-gray-900" data-testid="text-posts-count">{profileData.stats.posts}</span>
                        <span className="text-gray-500 text-sm ml-1">投稿</span>
                    </div>
                    <div>
                        <span className="font-bold text-gray-900" data-testid="text-likes-count">{profileData.stats.likes}</span>
                        <span className="text-gray-500 text-sm ml-1">いいね</span>
                    </div>
                    <div>
                        <span className="font-bold text-gray-900" data-testid="text-followers-count">{profileData.stats.followers}</span>
                        <span className="text-gray-500 text-sm ml-1">フォロワー</span>
                    </div>
                    <div>
                        <span className="font-bold text-gray-900" data-testid="text-following-count">{profileData.stats.following}</span>
                        <span className="text-gray-500 text-sm ml-1">フォロー</span>
                    </div>
                </motion.div>

                {/* Bio */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mb-6">
                    <p className="text-gray-800 text-sm whitespace-pre-line" data-testid="text-bio">{profileData.bio}</p>
                </motion.div>

                {/* Genre Rankings */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-5 mb-4 shadow-xl border-2 border-pink-200 relative overflow-hidden">
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 rounded-full blur-2xl" />
                    <div className="relative z-10">
                        <h3 className="font-bold text-pink-900 mb-3 text-lg flex items-center">
                            <Sparkles className="w-5 h-5 mr-2" />
                            ジャンル別ランキング(日間)
                        </h3>
                        <div className="space-y-2">
                            {profileData.genreRankings.map((item, index) => (
                                <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + index * 0.05 }} className="flex justify-between items-center bg-white/50 rounded-lg p-2">
                                    <span className="text-gray-800 font-medium" data-testid={`text-genre-${index}`}>{item.genre}</span>
                                    <span className="font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent" data-testid={`text-rank-${index}`}>{item.rank}位</span>
                                </motion.div>
                            ))}
                        </div>
                        
                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-pink-200">
                            <span className="text-sm text-pink-800 font-medium">ジャンル別ランキング(日間)を他ユーザーに表示する</span>
                            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setShowRankings(!showRankings)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${showRankings ? 'bg-gradient-to-r from-pink-500 to-pink-600' : 'bg-gray-300'}`} data-testid="button-toggle-rankings">
                                <motion.span animate={{ x: showRankings ? 20 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} className="inline-block h-4 w-4 rounded-full bg-white shadow-md" />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Subscription Plans */}
                <div className="space-y-3 mb-6">
                    {displayedPlans.map((plan, index) => (
                        <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + index * 0.05 }} whileHover={{ scale: 1.02, y: -2 }} className="bg-white border-2 border-pink-100 rounded-2xl p-5 relative shadow-lg">
                            {plan.isRecommended && (
                                <motion.div animate={{ y: [0, -2, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -top-3 left-4">
                                    <span className="bg-gradient-to-r from-pink-500 to-pink-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">おすすめ</span>
                                </motion.div>
                            )}
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 flex items-center mb-2 text-lg" data-testid={`text-plan-title-${plan.id}`}>
                                        {plan.title} {plan.emoji}
                                    </h4>
                                    <p className="text-sm text-gray-600 mb-2 font-medium" data-testid={`text-plan-price-${plan.id}`}>{plan.price} 投稿{plan.posts}件</p>
                                    <p className="text-xs text-gray-500" data-testid={`text-plan-description-${plan.id}`}>{plan.description}</p>
                                </div>
                                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handlePlanConfirm(plan.id)} className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-xl text-sm font-bold ml-4 shadow-md" data-testid={`button-plan-${plan.id}`}>
                                    確認する
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                    
                    {subscriptionPlans.length > 3 && (
                        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowAllPlans(!showAllPlans)} className="w-full text-center text-gray-600 py-3 flex items-center justify-center space-x-1 bg-white rounded-xl border-2 border-pink-100 font-medium shadow-md" data-testid="button-toggle-plans">
                            <span>すべてのプランを表示</span>
                            <motion.div animate={{ rotate: showAllPlans ? 180 : 0 }} transition={{ duration: 0.3 }}>
                                <ChevronDown size={16} />
                            </motion.div>
                        </motion.button>
                    )}
                </div>

                {/* Content Tabs */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="border-b-2 border-pink-100 mb-4">
                    <div className="flex space-x-8">
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveTab('posts')} className={`pb-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'posts' ? 'text-pink-600 border-pink-600' : 'text-gray-500 border-transparent'}`} data-testid="button-tab-posts">
                            投稿
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveTab('single')} className={`pb-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'single' ? 'text-pink-600 border-pink-600' : 'text-gray-500 border-transparent'}`} data-testid="button-tab-single">
                            単品販売
                        </motion.button>
                    </div>
                </motion.div>

                {/* Filters */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="flex items-center space-x-3 mb-4 overflow-x-auto">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center space-x-1 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 px-3 py-2 rounded-full text-sm font-medium border border-pink-200" data-testid="button-filter-tags">
                        <Filter size={16} />
                        <span>すべてのタグ</span>
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleFilterChange('all')} className={`px-3 py-2 rounded-full text-sm font-bold transition-all shadow-md ${selectedFilter === 'all' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white' : 'bg-white text-gray-700 border border-pink-100'}`} data-testid="button-filter-all">
                        All
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleFilterChange('video')} className={`p-2 rounded-full transition-all shadow-md ${selectedFilter === 'video' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white' : 'bg-white text-gray-700 border border-pink-100'}`} data-testid="button-filter-video">
                        <Video size={16} />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleFilterChange('image')} className={`p-2 rounded-full transition-all shadow-md ${selectedFilter === 'image' ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white' : 'bg-white text-gray-700 border border-pink-100'}`} data-testid="button-filter-image">
                        <Image size={16} />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center space-x-1 bg-white text-gray-700 px-3 py-2 rounded-full text-sm ml-auto border border-pink-100 font-medium shadow-md" data-testid="button-sort">
                        <span>新しい↓</span>
                    </motion.button>
                </motion.div>

                {/* Content Grid */}
                <div className="grid grid-cols-3 gap-2">
                    {contentData.map((item, index) => (
                        <motion.div key={item.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 + index * 0.02 }} whileHover={{ scale: 1.05, y: -4 }} onClick={() => handleContentClick(item.id)} className="aspect-square bg-gray-200 rounded-xl overflow-hidden relative group cursor-pointer shadow-md" data-testid={`card-content-${item.id}`}>
                            <div className="w-full h-full bg-gradient-to-br from-pink-300 to-purple-400 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">{item.id}</span>
                            </div>
                            
                            {item.isFree && (
                                <div className="absolute top-2 left-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white text-xs px-2 py-1 rounded-lg font-bold shadow-lg">
                                    FREE
                                </div>
                            )}
                            
                            {item.watermark && (
                                <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                                    {item.watermark}
                                </div>
                            )}
                            
                            {item.type === 'video' && item.duration && (
                                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-medium">
                                    {item.duration}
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

            {/* Edit Profile Button */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="fixed bottom-20 left-4 right-4 z-10">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleEditProfile} className="w-full bg-white border-2 border-pink-200 text-pink-600 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 shadow-xl hover:bg-pink-50 transition-colors" data-testid="button-edit-profile">
                    <Edit3 size={20} />
                    <span>プロフィールを編集</span>
                </motion.button>
            </motion.div>

            {/* Share Modal */}
            <AnimatePresence>
                {showShareModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowShareModal(false)}>
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">プロフィールをシェア</h3>
                            <div className="space-y-3">
                                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleCopyLink} className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200" data-testid="button-copy-link">
                                    <Copy size={20} className="text-gray-600" />
                                    <span className="text-gray-900 font-medium">リンクをコピー</span>
                                </motion.button>
                                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowShareModal(false)} className="w-full p-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl font-bold shadow-md" data-testid="button-cancel-share">
                                    キャンセル
                                </motion.button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Plan Modal */}
            <AnimatePresence>
                {showPlanModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowPlanModal(null)}>
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
                            {(() => {
                                const plan = subscriptionPlans.find(p => p.id === showPlanModal);
                                return (
                                    <>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.title}</h3>
                                        <p className="text-sm text-gray-600 mb-4 font-medium">{plan.price} - 投稿{plan.posts}件</p>
                                        <p className="text-sm text-gray-700 mb-6">{plan.description}</p>
                                        <div className="flex space-x-3">
                                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowPlanModal(null)} className="flex-1 p-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors font-bold" data-testid="button-cancel-plan">
                                                キャンセル
                                            </motion.button>
                                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handlePlanSubscribe(plan.id)} className="flex-1 p-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl font-bold shadow-md" data-testid="button-subscribe-plan">
                                                加入する
                                            </motion.button>
                                        </div>
                                    </>
                                );
                            })()}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <BottomNavigationWithCreator active="account" />
        </div>
    );
};

export default ProfilePage;
