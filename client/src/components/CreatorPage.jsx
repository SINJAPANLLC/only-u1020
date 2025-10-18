import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Crown, UserPlus, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const CreatorPage = () => {
    const [followingCreators, setFollowingCreators] = useState(new Set());

    const navigate = useNavigate();
    const { t } = useTranslation();
    
    const creators = [
        {
            id: 1,
            name: "Jukiya",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616c933448c?w=150&h=150&fit=crop&crop=face",
            likes: "33K",
            followers: "25.3K",
            isVerified: true,
        },
        {
            id: 2,
            name: "The daily life of a secret account boy",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            likes: "64.6K",
            followers: "101.6K",
            isVerified: true,
        },
        {
            id: 3,
            name: "Male -YUU- NTR with a boyfriend, a married...",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            likes: "56.0K",
            followers: "106.3K",
            isVerified: true,
        },
        {
            id: 4,
            name: "👑👑Secret Account Japan👑👑",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
            likes: "254.4K",
            followers: "379.2K",
            isVerified: true,
        },
        {
            id: 5,
            name: "SNAPTOKYO",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            likes: "186.8K",
            followers: "229.1K",
            isVerified: true,
        },
        {
            id: 6,
            name: "Squirting Rurutan🧊",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
            likes: "16.7K",
            followers: "118.5K",
            isVerified: true,
        }
    ];

    const toggleFollow = (creatorId) => {
        setFollowingCreators(prev => {
            const newSet = new Set(prev);
            if (newSet.has(creatorId)) {
                newSet.delete(creatorId);
            } else {
                newSet.add(creatorId);
            }
            return newSet;
        });
    };

    // ランキングバッジの色を取得
    const getRankBadgeColor = (rank) => {
        switch (rank) {
            case 1:
                return "bg-gradient-to-br from-yellow-400 to-yellow-500"; // 金色
            case 2:
                return "bg-gradient-to-br from-gray-300 to-gray-400"; // 銀色
            case 3:
                return "bg-gradient-to-br from-orange-400 to-orange-500"; // 銅色
            default:
                return "bg-gradient-to-br from-gray-200 to-gray-300"; // その他
        }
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
            {/* Creator List */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-4xl mx-auto"
            >
                <div className="space-y-3">
                    {creators.map((creator, index) => {
                        const isFollowing = followingCreators.has(creator.id);

                        return (
                            <motion.div
                                key={creator.id}
                                variants={itemVariants}
                                whileHover={{ scale: 1.01 }}
                                className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-sm transition-all"
                                data-testid={`creator-card-${creator.id}`}
                            >
                                <div className="flex items-center gap-3">
                                    {/* ランキングバッジ */}
                                    <div className={`w-8 h-8 rounded-full ${getRankBadgeColor(index + 1)} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                        {index < 3 ? (
                                            <Crown className="w-4 h-4 text-white" />
                                        ) : (
                                            <span className="text-white text-xs font-bold">{index + 1}</span>
                                        )}
                                    </div>

                                    {/* アバターと認証マーク */}
                                    <div className="relative flex-shrink-0">
                                        <img
                                            src={creator.avatar}
                                            alt={creator.name}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                        {creator.isVerified && (
                                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                                                <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                            </div>
                                        )}
                                    </div>

                                    {/* クリエイター情報 */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-gray-800 text-sm truncate mb-1">
                                            {creator.name}
                                        </h3>

                                        <div className="flex items-center gap-3 text-xs">
                                            <div className="flex items-center gap-1 text-pink-500">
                                                <Heart size={14} className="fill-current" />
                                                <span className="font-medium">{creator.likes}</span>
                                            </div>
                                            <div className="text-pink-500 font-medium">
                                                {creator.followers} {t('creatorPage.followers')}
                                            </div>
                                        </div>
                                    </div>

                                    {/* フォローボタン */}
                                    <button
                                        onClick={() => toggleFollow(creator.id)}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all border-2 flex items-center gap-1 flex-shrink-0 ${
                                            isFollowing
                                                ? "bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200"
                                                : "bg-white border-pink-500 text-pink-500 hover:bg-pink-50"
                                        }`}
                                        data-testid={`follow-button-${creator.id}`}
                                    >
                                        <UserPlus size={16} />
                                        <UserPlus size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* See More Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-8"
                >
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/rankingpage')}
                        className="w-full py-4 bg-white hover:bg-gray-50 text-pink-500 font-semibold rounded-2xl border-2 border-pink-500 transition-all duration-300 shadow-sm hover:shadow-md"
                        data-testid="button-see-more-creators"
                    >
                        <div className="flex items-center justify-center gap-2">
                            <span>{t('creatorPage.seeMore')}</span>
                            <motion.div
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.div>
                        </div>
                    </motion.button>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default CreatorPage;
