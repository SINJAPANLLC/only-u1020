import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Share2,
    Heart,
    MessageCircle,
    Bookmark,
    MoreHorizontal,
    Play,
    Pause,
    Volume2,
    VolumeX,
    User,
    CheckCircle,
    ArrowUp,
    ArrowDown
} from 'lucide-react';
import VideoPlayer from '../VideoPlayer';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';
import { useUserInteractions } from '../../hooks/useUserInteractions';
import { useUserStats } from '../../context/UserStatsContext';

const VideoPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const { likedPosts, savedPosts, toggleLike, toggleSave } = useUserInteractions();
    
    // useUserStatsのエラーハンドリング
    let updateLikedCount, updateSavedCount;
    try {
        const userStats = useUserStats();
        updateLikedCount = userStats.updateLikedCount;
        updateSavedCount = userStats.updateSavedCount;
    } catch (error) {
        console.warn('UserStats not available:', error);
        updateLikedCount = () => {};
        updateSavedCount = () => {};
    }
    
    const [isVideoPlaying, setIsVideoPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [localLikedPosts, setLocalLikedPosts] = useState(new Set());
    const [localSavedPosts, setLocalSavedPosts] = useState(new Set());
    const [showComments, setShowComments] = useState(false);

    // サンプル動画データ
    const videoData = {
        id: id,
        title: '特別なコンテンツ - ミルク',
        description: 'ファンの皆様への特別なコンテンツです。\n\n#OnlyU #ミルク #特別動画',
        creator: {
            name: 'ミルク',
            username: '@milk_av',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616c933448c?w=150&h=150&fit=crop&crop=face',
            isVerified: true,
            followers: 12500
        },
        type: 'video',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop',
        likes: 892,
        comments: 156,
        bookmarks: 234,
        views: 15420,
        uploadDate: '2024-03-15',
        tags: ['特別', 'ファン限定', 'ミルク'],
        userId: 'creator_1'
    };

    const comments = [
        {
            id: 1,
            user: {
                name: 'ファン1',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
                username: '@fan1'
            },
            content: '素晴らしいコンテンツですね！',
            time: '2時間前',
            likes: 12
        },
        {
            id: 2,
            user: {
                name: 'ファン2',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616c933448c?w=40&h=40&fit=crop&crop=face',
                username: '@fan2'
            },
            content: 'いつもありがとうございます！',
            time: '3時間前',
            likes: 8
        }
    ];

    // Handle video playback
    const toggleVideoPlayback = () => {
        if (videoRef.current) {
            try {
                if (isVideoPlaying) {
                    videoRef.current.pause();
                    setIsVideoPlaying(false);
                } else {
                    const playPromise = videoRef.current.play();
                    if (playPromise !== undefined) {
                        playPromise.then(() => {
                            setIsVideoPlaying(true);
                        }).catch(error => {
                            console.log("Playback failed:", error);
                            setIsVideoPlaying(false);
                        });
                    }
                }
            } catch (error) {
                console.error("Error in toggleVideoPlayback:", error);
                setIsVideoPlaying(false);
            }
        }
    };

    // Handle mute toggle
    const toggleMute = () => {
        if (videoRef.current) {
            try {
                videoRef.current.muted = !isMuted;
                setIsMuted(!isMuted);
            } catch (error) {
                console.error("Error in toggleMute:", error);
            }
        }
    };

    // Handle like toggle
    const handleToggleLike = async (e) => {
        try {
            e.stopPropagation();
            const wasLiked = localLikedPosts.has(videoData.id);
            
            setLocalLikedPosts(prev => {
                const newSet = new Set(prev);
                if (newSet.has(videoData.id)) {
                    newSet.delete(videoData.id);
                    try {
                        updateLikedCount(-1);
                    } catch (statsError) {
                        console.warn('Error updating liked count:', statsError);
                    }
                } else {
                    newSet.add(videoData.id);
                    try {
                        updateLikedCount(1);
                    } catch (statsError) {
                        console.warn('Error updating liked count:', statsError);
                    }
                }
                return newSet;
            });
            
            toggleLike(videoData.id).catch(error => {
                console.error('Error toggling like:', error);
                try {
                    updateLikedCount(wasLiked ? 1 : -1);
                } catch (statsError) {
                    console.warn('Error reverting liked count:', statsError);
                }
            });
        } catch (error) {
            console.error('Error in handleToggleLike:', error);
        }
    };

    // Handle bookmark toggle
    const handleToggleBookmark = async (e) => {
        try {
            e.stopPropagation();
            const wasSaved = localSavedPosts.has(videoData.id);
            
            setLocalSavedPosts(prev => {
                const newSet = new Set(prev);
                if (newSet.has(videoData.id)) {
                    newSet.delete(videoData.id);
                    try {
                        updateSavedCount(-1);
                    } catch (statsError) {
                        console.warn('Error updating saved count:', statsError);
                    }
                } else {
                    newSet.add(videoData.id);
                    try {
                        updateSavedCount(1);
                    } catch (statsError) {
                        console.warn('Error updating saved count:', statsError);
                    }
                }
                return newSet;
            });
            
            toggleSave(videoData.id).catch(error => {
                console.error('Error toggling save:', error);
                try {
                    updateSavedCount(wasSaved ? 1 : -1);
                } catch (statsError) {
                    console.warn('Error reverting saved count:', statsError);
                }
            });
        } catch (error) {
            console.error('Error in handleToggleBookmark:', error);
        }
    };

    // Handle profile navigation
    const handleAccountClick = () => {
        try {
            navigate(`/profile/${videoData.userId}`);
        } catch (error) {
            console.error('Error navigating to profile:', error);
        }
    };

    // Handle share
    const handleShare = async (e) => {
        e.stopPropagation();
        try {
            await navigator.clipboard.writeText(window.location.href);
            alert('URLをクリップボードにコピーしました');
        } catch (error) {
            console.log('Error copying to clipboard:', error);
            alert('シェア機能が利用できません');
        }
    };

    return (
        <div className="relative w-full h-screen bg-black overflow-hidden">
            {/* Top Navigation */}
            <motion.div 
                className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/60 to-transparent"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div className="flex items-center justify-between">
                    <motion.button 
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ scale: 1.1 }}
                        onClick={() => navigate(-1)}
                        className="cursor-pointer"
                        data-testid="button-back"
                    >
                        <ArrowLeft size={24} className="text-white" strokeWidth={2} />
                    </motion.button>
                    
                    <div className="flex items-center space-x-3">
                        <motion.button 
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.1 }}
                            onClick={handleShare}
                            className="cursor-pointer"
                            data-testid="button-share"
                        >
                            <Share2 size={24} className="text-white" strokeWidth={2} />
                        </motion.button>
                        <motion.button 
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.1 }}
                            onClick={(e) => {
                                e.stopPropagation();
                                alert('オプション機能は準備中です');
                            }}
                            className="cursor-pointer"
                            data-testid="button-more"
                        >
                            <MoreHorizontal size={24} className="text-white" strokeWidth={2} />
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            {/* Main Content */}
            <div className="w-full h-full relative">
                {/* Background Video */}
                <div className="absolute inset-0">
                    {videoData.type === 'video' ? (
                        <VideoPlayer
                            videoUrl={videoData.videoUrl}
                            posterUrl={videoData.thumbnail}
                            title={videoData.title}
                            isSubscribed={true}
                            onQualityChange={(quality) => {
                                console.log('Quality changed to:', quality);
                            }}
                        />
                    ) : (
                        <img
                            src={videoData.thumbnail}
                            alt={videoData.title}
                            className="w-full h-full object-cover"
                        />
                    )}
                    
                    {/* Blur overlay */}
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
                </div>

                {/* Center Play Button */}
                {videoData.type === 'video' && !isVideoPlaying && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center z-10"
                    >
                        <button
                            onClick={toggleVideoPlayback}
                            className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                            data-testid="button-play"
                        >
                            <Play size={32} className="text-white ml-1" />
                        </button>
                    </motion.div>
                )}

                {/* Right Side Actions */}
                <div className="absolute right-4 bottom-28 z-30 flex flex-col items-center space-y-5">
                    {/* Creator Avatar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-center cursor-pointer"
                        onClick={handleAccountClick}
                        whileTap={{ scale: 0.9 }}
                        data-testid="button-creator-avatar"
                    >
                        <div className="relative">
                            <motion.img
                                src={videoData.creator.avatar}
                                alt={videoData.creator.name}
                                className="w-12 h-12 rounded-full border-2 border-white shadow-lg object-cover"
                                whileHover={{ scale: 1.1 }}
                            />
                            {videoData.creator.isVerified && (
                                <div className="absolute -bottom-1 -right-1 bg-pink-500 rounded-full p-0.5">
                                    <CheckCircle className="w-4 h-4 text-white" fill="currentColor" />
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Like Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col items-center cursor-pointer"
                        onClick={handleToggleLike}
                        whileTap={{ scale: 0.9 }}
                        data-testid="button-like"
                    >
                        <motion.div
                            className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                localLikedPosts.has(videoData.id)
                                    ? 'bg-gradient-to-br from-pink-500 to-pink-600'
                                    : 'bg-white/20 backdrop-blur-sm'
                            }`}
                            whileHover={{ scale: 1.1 }}
                            animate={localLikedPosts.has(videoData.id) ? { scale: [1, 1.2, 1] } : {}}
                        >
                            <Heart
                                size={24}
                                className={`${
                                    localLikedPosts.has(videoData.id) ? 'text-white' : 'text-white'
                                }`}
                                fill={localLikedPosts.has(videoData.id) ? 'currentColor' : 'none'}
                            />
                        </motion.div>
                        <motion.span
                            className="text-white text-sm font-bold mt-1 drop-shadow-lg"
                            animate={localLikedPosts.has(videoData.id) ? { scale: [1, 1.2, 1] } : {}}
                        >
                            {videoData.likes + (localLikedPosts.has(videoData.id) ? 1 : 0)}
                        </motion.span>
                    </motion.div>

                    {/* Comment Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col items-center cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowComments(!showComments);
                        }}
                        whileTap={{ scale: 0.9 }}
                        data-testid="button-comment"
                    >
                        <motion.div
                            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                            whileHover={{ scale: 1.1 }}
                        >
                            <MessageCircle size={24} className="text-white" />
                        </motion.div>
                        <span className="text-white text-sm font-bold mt-1 drop-shadow-lg">
                            {videoData.comments}
                        </span>
                    </motion.div>

                    {/* Bookmark Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col items-center cursor-pointer"
                        onClick={handleToggleBookmark}
                        whileTap={{ scale: 0.9 }}
                        data-testid="button-bookmark"
                    >
                        <motion.div
                            className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                localSavedPosts.has(videoData.id)
                                    ? 'bg-gradient-to-br from-pink-500 to-pink-600'
                                    : 'bg-white/20 backdrop-blur-sm'
                            }`}
                            whileHover={{ scale: 1.1 }}
                            animate={localSavedPosts.has(videoData.id) ? { scale: [1, 1.2, 1] } : {}}
                        >
                            <Bookmark
                                size={24}
                                className={`${
                                    localSavedPosts.has(videoData.id) ? 'text-white' : 'text-white'
                                }`}
                                fill={localSavedPosts.has(videoData.id) ? 'currentColor' : 'none'}
                            />
                        </motion.div>
                        <motion.span
                            className="text-white text-sm font-bold mt-1 drop-shadow-lg"
                            animate={localSavedPosts.has(videoData.id) ? { scale: [1, 1.2, 1] } : {}}
                        >
                            {videoData.bookmarks + (localSavedPosts.has(videoData.id) ? 1 : 0)}
                        </motion.span>
                    </motion.div>

                    {/* Share Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col items-center cursor-pointer"
                        onClick={handleShare}
                        whileTap={{ scale: 0.9 }}
                        data-testid="button-share-action"
                    >
                        <motion.div
                            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                            whileHover={{ scale: 1.1 }}
                        >
                            <Share2 size={24} className="text-white" />
                        </motion.div>
                    </motion.div>
                </div>

                {/* Bottom Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute bottom-20 left-0 right-0 z-20 px-4 pb-4"
                >
                    <div className="max-w-xs">
                        {/* Creator Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex items-center space-x-3 mb-3 cursor-pointer"
                            onClick={handleAccountClick}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                    <h3 className="text-white font-bold text-lg drop-shadow-lg">
                                        {videoData.creator.name}
                                    </h3>
                                    {videoData.creator.isVerified && (
                                        <CheckCircle className="w-4 h-4 text-pink-500" fill="currentColor" />
                                    )}
                                </div>
                                <p className="text-white/80 text-sm drop-shadow-lg">
                                    {videoData.creator.username}
                                </p>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-5 py-1.5 rounded-full text-sm font-bold shadow-lg"
                                data-testid="button-follow"
                            >
                                フォロー
                            </motion.button>
                        </motion.div>

                        {/* Title */}
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-white text-base mb-2 drop-shadow-lg line-clamp-2"
                        >
                            {videoData.title}
                        </motion.p>

                        {/* Tags */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-2"
                        >
                            {videoData.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="text-white text-sm drop-shadow-lg font-medium"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Comments Modal */}
            <AnimatePresence>
                {showComments && (
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl shadow-2xl"
                        style={{ maxHeight: '70vh' }}
                    >
                        <div className="p-4">
                            {/* Handle */}
                            <div className="w-12 h-1 bg-pink-200 rounded-full mx-auto mb-4"></div>
                            
                            {/* Header */}
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
                                    コメント {videoData.comments}件
                                </h3>
                                <button
                                    onClick={() => setShowComments(false)}
                                    className="text-pink-500 font-medium"
                                    data-testid="button-close-comments"
                                >
                                    閉じる
                                </button>
                            </div>

                            {/* Comments List */}
                            <div className="space-y-4 max-h-96 overflow-y-auto">
                                {comments.map((comment) => (
                                    <motion.div
                                        key={comment.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex space-x-3"
                                    >
                                        <img
                                            src={comment.user.avatar}
                                            alt={comment.user.name}
                                            className="w-10 h-10 rounded-full object-cover border-2 border-pink-100"
                                        />
                                        <div className="flex-1">
                                            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-3">
                                                <div className="flex items-center space-x-2 mb-1">
                                                    <span className="font-bold text-pink-900">{comment.user.name}</span>
                                                    <span className="text-xs text-pink-500">{comment.time}</span>
                                                </div>
                                                <p className="text-pink-800">{comment.content}</p>
                                            </div>
                                            <div className="flex items-center space-x-4 mt-2 ml-3">
                                                <button className="flex items-center space-x-1 text-pink-500">
                                                    <Heart size={14} />
                                                    <span className="text-xs font-medium">{comment.likes}</span>
                                                </button>
                                                <button className="text-xs text-pink-500 font-medium">返信</button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Add Comment */}
                            <div className="mt-4 flex space-x-3 border-t border-pink-100 pt-4">
                                <img
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
                                    alt="Your avatar"
                                    className="w-10 h-10 rounded-full object-cover border-2 border-pink-100"
                                />
                                <div className="flex-1 flex">
                                    <input
                                        type="text"
                                        placeholder="コメントを追加..."
                                        className="flex-1 p-3 border-2 border-pink-100 rounded-l-full focus:ring-2 focus:ring-pink-500 focus:border-transparent bg-pink-50/50"
                                        data-testid="input-comment"
                                    />
                                    <button
                                        className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 rounded-r-full hover:from-pink-600 hover:to-pink-700 transition-all font-medium shadow-lg"
                                        data-testid="button-send-comment"
                                    >
                                        送信
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <BottomNavigationWithCreator active="feed" />
        </div>
    );
};

export default VideoPage;
