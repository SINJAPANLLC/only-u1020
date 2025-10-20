import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Share,
    Heart,
    MessageCircle,
    Bookmark,
    MoreHorizontal,
    Play,
    Volume2,
    VolumeX,
    ChevronDown,
    Film,
    Maximize,
    Minimize
} from 'lucide-react';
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
    const [isFullscreen, setIsFullscreen] = useState(false);
    const containerRef = useRef(null);

    // サンプル動画データ
    const videoData = {
        id: id,
        title: 'Sweet Dreams Video',
        description: 'Giveaway Event - 限定コンテンツもっと長く',
        creator: {
            name: 'クリエイター名',
            username: '@creator',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616c933448c?w=150&h=150&fit=crop&crop=face',
            isVerified: true,
            followers: 12500
        },
        type: 'video',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnail: '/sample-1.png',
        imageUrl: '/sample-1.png',
        likes: 308,
        comments: 156,
        bookmarks: 293,
        views: 15420,
        uploadDate: '18日前',
        tags: ['可愛い', 'ギャル', '個人撮影'],
        userId: 'creator_1'
    };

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
            const postUrl = window.location.href;
            const shareText = `${videoData?.title}\n${postUrl}`;
            
            if (navigator.share) {
                navigator.share({
                    title: videoData?.title,
                    text: videoData?.description,
                    url: postUrl
                }).then(() => {
                    console.log('Successfully shared');
                }).catch(error => {
                    console.log('Error sharing:', error);
                });
            } else {
                navigator.clipboard.writeText(postUrl).then(() => {
                    console.log('URL copied to clipboard');
                }).catch(error => {
                    console.log('Error copying to clipboard:', error);
                });
            }
        } catch (error) {
            console.error('Error in share action:', error);
        }
    };

    // Handle fullscreen
    const handleFullscreen = async () => {
        try {
            if (!document.fullscreenElement) {
                await containerRef.current?.requestFullscreen();
                setIsFullscreen(true);
            } else {
                await document.exitFullscreen();
                setIsFullscreen(false);
            }
        } catch (error) {
            console.log('Fullscreen error:', error);
        }
    };

    // Auto-play video on mount
    useEffect(() => {
        if (videoRef.current && videoData.type === 'video') {
            videoRef.current.play().catch(e => {
                console.log('Auto-play failed:', e);
                setIsVideoPlaying(false);
            });
        }
    }, []);

    return (
        <>
            <div className="relative w-full h-screen bg-black overflow-hidden">
                {/* Top Navigation */}
                <motion.div 
                    className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/60 to-transparent"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                            <motion.div 
                                className="flex flex-col items-center"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                <motion.span 
                                    className="text-white text-base font-bold border-0 shadow-none"
                                    whileTap={{ scale: 0.95 }}
                                    data-testid="tab-recommended"
                                >
                                    おすすめ
                                </motion.span>
                                <motion.div 
                                    className="w-12 h-0.5 bg-white rounded-full mt-1"
                                    initial={{ width: 0 }}
                                    animate={{ width: 48 }}
                                    transition={{ delay: 0.3, duration: 0.4 }}
                                />
                            </motion.div>
                            <motion.span 
                                className="text-gray-400 text-base font-medium border-0 shadow-none"
                                whileTap={{ scale: 0.95 }}
                                whileHover={{ color: "#ffffff" }}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                data-testid="tab-following"
                            >
                                フォロー中
                            </motion.span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                            <motion.button 
                                whileTap={{ scale: 0.9 }}
                                whileHover={{ scale: 1.1 }}
                                onClick={handleShare}
                                className="cursor-pointer"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                data-testid="button-share"
                            >
                                <Share size={24} className="text-white" strokeWidth={2} />
                            </motion.button>
                            <motion.button 
                                whileTap={{ scale: 0.9 }}
                                whileHover={{ scale: 1.1 }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    alert('オプション機能は準備中です');
                                }}
                                className="cursor-pointer"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                data-testid="button-more"
                            >
                                <MoreHorizontal size={24} className="text-white" strokeWidth={2} />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content */}
                <div className="w-full h-full relative">
                    {/* Background Video/Image */}
                    <div className="absolute inset-0">
                        {videoData.type === 'video' ? (
                            <video
                                ref={videoRef}
                                src={videoData.videoUrl}
                                poster={videoData.thumbnail}
                                className="w-full h-full object-cover"
                                loop
                                playsInline
                                muted={isMuted}
                                onClick={toggleVideoPlayback}
                                data-testid="video-player"
                            />
                        ) : (
                            <img
                                src={videoData.imageUrl}
                                alt={videoData.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    console.error('Image load error:', e);
                                    e.target.src = '/logo192.png';
                                }}
                            />
                        )}
                    </div>

                    {/* Center Play Button for videos */}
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
                        {/* Swipe Indicator */}
                        <motion.div 
                            className="flex flex-col items-center cursor-pointer"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.1 }}
                            onClick={() => navigate(-1)}
                            data-testid="button-swipe-back"
                        >
                            <motion.div 
                                className="flex flex-col items-center"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <ChevronDown size={28} className="text-white" strokeWidth={1.5} />
                                <span className="text-white text-[11px] font-medium mt-0.5">Swipe</span>
                            </motion.div>
                        </motion.div>

                        {/* Creator Profile */}
                        <motion.div 
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.1 }}
                            onClick={handleAccountClick}
                            className="cursor-pointer relative"
                            data-testid="button-creator-profile"
                        >
                            <motion.img
                                src={videoData.creator.avatar}
                                alt={videoData.creator.name}
                                className="w-12 h-12 rounded-full border-2 border-white shadow-lg"
                                animate={{ 
                                    boxShadow: [
                                        "0 0 0 0 rgba(255, 255, 255, 0.4)",
                                        "0 0 0 8px rgba(255, 255, 255, 0)",
                                        "0 0 0 0 rgba(255, 255, 255, 0)"
                                    ]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <motion.div 
                                className="absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center shadow-lg"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <span className="text-white text-[11px] font-bold">+</span>
                            </motion.div>
                        </motion.div>

                        {/* Like Button */}
                        <motion.div
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.15 }}
                            onClick={handleToggleLike}
                            onMouseDown={(e) => e.stopPropagation()}
                            onTouchStart={(e) => e.stopPropagation()}
                            className="flex flex-col items-center cursor-pointer"
                            data-testid="button-like"
                        >
                            <motion.div
                                animate={localLikedPosts.has(videoData.id) ? {
                                    scale: [1, 1.3, 1],
                                    rotate: [0, -15, 15, 0]
                                } : {
                                    y: [0, -2, 0]
                                }}
                                transition={localLikedPosts.has(videoData.id) ? 
                                    { duration: 0.5 } : 
                                    { duration: 2, repeat: Infinity, ease: "easeInOut" }
                                }
                            >
                                <Heart
                                    size={32}
                                    className={`${localLikedPosts.has(videoData.id) ? 'text-pink-500 fill-pink-500' : 'text-white'}`}
                                    strokeWidth={1.5}
                                />
                            </motion.div>
                            <motion.span 
                                className="text-white text-xs font-semibold mt-0.5"
                                key={videoData.likes}
                                initial={{ scale: 1.2, opacity: 0.5 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                {videoData.likes + (localLikedPosts.has(videoData.id) ? 1 : 0)}
                            </motion.span>
                        </motion.div>

                        {/* Bookmark Button */}
                        <motion.div
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.15 }}
                            onClick={handleToggleBookmark}
                            onMouseDown={(e) => e.stopPropagation()}
                            onTouchStart={(e) => e.stopPropagation()}
                            className="flex flex-col items-center cursor-pointer"
                            data-testid="button-bookmark"
                        >
                            <motion.div
                                animate={localSavedPosts.has(videoData.id) ? {
                                    scale: [1, 1.3, 1],
                                    rotate: [0, -15, 15, 0]
                                } : {
                                    y: [0, -2, 0]
                                }}
                                transition={localSavedPosts.has(videoData.id) ? 
                                    { duration: 0.5 } : 
                                    { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
                                }
                            >
                                <Bookmark
                                    size={32}
                                    className={`${localSavedPosts.has(videoData.id) ? 'text-pink-500 fill-pink-500' : 'text-white'}`}
                                    strokeWidth={1.5}
                                />
                            </motion.div>
                            <motion.span 
                                className="text-white text-xs font-semibold mt-0.5"
                                key={videoData.bookmarks}
                                initial={{ scale: 1.2, opacity: 0.5 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                {videoData.bookmarks + (localSavedPosts.has(videoData.id) ? 1 : 0)}
                            </motion.span>
                        </motion.div>

                        {/* Comment Button */}
                        <motion.div
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.15 }}
                            onClick={(e) => {
                                e.stopPropagation();
                                alert('コメント機能は準備中です');
                            }}
                            onMouseDown={(e) => e.stopPropagation()}
                            onTouchStart={(e) => e.stopPropagation()}
                            className="flex flex-col items-center cursor-pointer"
                            data-testid="button-comment"
                        >
                            <motion.div
                                animate={{ y: [0, -2, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                            >
                                <MessageCircle size={32} className="text-white" strokeWidth={1.5} />
                            </motion.div>
                            <span className="text-white text-xs font-semibold mt-0.5">{videoData.comments}</span>
                        </motion.div>

                        {/* Mute Button */}
                        {videoData.type === 'video' && (
                            <motion.div
                                whileTap={{ scale: 0.9 }}
                                whileHover={{ scale: 1.15 }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleMute();
                                }}
                                onMouseDown={(e) => e.stopPropagation()}
                                onTouchStart={(e) => e.stopPropagation()}
                                className="flex flex-col items-center cursor-pointer"
                                data-testid="button-mute"
                            >
                                <motion.div
                                    animate={{ y: [0, -2, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                                >
                                    {isMuted ? (
                                        <VolumeX size={32} className="text-white" strokeWidth={1.5} />
                                    ) : (
                                        <Volume2 size={32} className="text-white" strokeWidth={1.5} />
                                    )}
                                </motion.div>
                            </motion.div>
                        )}

                        {/* Fullscreen Button */}
                        <motion.div
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ scale: 1.15 }}
                            onClick={handleFullscreen}
                            onMouseDown={(e) => e.stopPropagation()}
                            onTouchStart={(e) => e.stopPropagation()}
                            className="flex flex-col items-center cursor-pointer"
                            data-testid="button-fullscreen"
                        >
                            <motion.div 
                                animate={{ y: [0, -2, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                            >
                                {isFullscreen ? (
                                    <Minimize size={32} className="text-white" strokeWidth={1.5} />
                                ) : (
                                    <Maximize size={32} className="text-white" strokeWidth={1.5} />
                                )}
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Bottom Content */}
                    <motion.div 
                        className="absolute bottom-16 left-0 right-0 z-20 p-4 pb-4 bg-gradient-to-t from-black via-black/95 to-transparent"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        {/* Watch Main Video Button */}
                        <motion.div 
                            className="mb-3 flex"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.4 }}
                        >
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                whileHover={{ scale: 1.02 }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    alert('本編を視聴する機能は準備中です');
                                }}
                                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-2.5 px-4 rounded-lg flex items-center shadow-lg"
                                data-testid="button-watch-main-video"
                            >
                                <Film size={16} className="mr-1.5" strokeWidth={2.5} />
                                <span className="font-bold text-xs">本編を視聴する</span>
                                <ChevronDown size={14} className="ml-1 rotate-[-90deg]" strokeWidth={2.5} />
                            </motion.button>
                        </motion.div>

                        {/* Video Title */}
                        <motion.div 
                            className="text-white text-sm font-bold mb-1.5 text-left"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.4 }}
                            data-testid="video-title"
                        >
                            {videoData?.title || 'タイトル'}
                        </motion.div>

                        {/* Video Description */}
                        <motion.div 
                            className="text-white/90 text-xs mb-2 line-clamp-2 text-left"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.4 }}
                            data-testid="video-description"
                        >
                            {videoData?.description || '説明'}
                        </motion.div>

                        {/* More Button */}
                        <motion.button 
                            className="text-white text-xs mb-2 flex items-center text-left"
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            もっと見る
                            <motion.div
                                animate={{ y: [0, 2, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <ChevronDown size={14} className="ml-0.5" strokeWidth={2} />
                            </motion.div>
                        </motion.button>

                        {/* Tags */}
                        <motion.div 
                            className="flex flex-wrap gap-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            {videoData.tags.map((tag, index) => (
                                <motion.span
                                    key={tag}
                                    className="px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white text-[10px] rounded border border-white/30"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.6 + index * 0.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    data-testid={`tag-${tag}`}
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <BottomNavigationWithCreator />
        </>
    );
};

export default VideoPage;
