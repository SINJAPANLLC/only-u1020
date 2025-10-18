import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Star, UserPlus, Crown, Check } from "lucide-react";
import BottomNavigation from "../components/BottomNavigation";
import { t } from "i18next";

const CleanCreatorPage = () => {
    const [followingCreators, setFollowingCreators] = useState(new Set());

    const creators = [
        {
            id: 1,
            name: "雄 -YUU- 彼氏持ち、人妻、ママをNTR",
            followers: "119.2K",
            likes: "73.4K",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616c933448c?w=100&h=100&fit=crop&crop=face",
            isVerified: true,
        },
        {
            id: 2,
            name: "風俗ブイログ【ただの趣味。】",
            followers: "21.6K",
            likes: "8.2K",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
            isVerified: true,
        },
        {
            id: 3,
            name: "💎👑裏垢Japan👑💎",
            followers: "392.7K",
            likes: "287.0K",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            isVerified: true,
        },
        {
            id: 4,
            name: "裏垢男子の日常",
            followers: "114.4K",
            likes: "88.2K",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
            isVerified: true,
        },
        {
            id: 5,
            name: "ジュキヤ",
            followers: "47.7K",
            likes: "7.1K",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
            isVerified: true,
        },
        {
            id: 6,
            name: "大学生の日常",
            followers: "48.5K",
            likes: "74.8K",
            avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&h=100&fit=crop&crop=face",
            isVerified: true,
        },
    ];

    const toggleFollow = (creatorId) => {
        setFollowingCreators((prev) => {
            const newSet = new Set(prev);
            newSet.has(creatorId) ? newSet.delete(creatorId) : newSet.add(creatorId);
            return newSet;
        });
    };

    // ランキングバッジの色を取得
    const getRankBadgeColor = (rank) => {
        switch (rank) {
            case 1:
                return "bg-gradient-to-br from-yellow-400 to-yellow-500 text-white"; // 金色
            case 2:
                return "bg-gradient-to-br from-gray-300 to-gray-400 text-white"; // 銀色
            case 3:
                return "bg-gradient-to-br from-orange-400 to-orange-500 text-white"; // 銅色
            default:
                return "bg-gray-200 text-gray-600"; // その他
        }
    };

    return (
        <div className="mb-12">
            <div className="max-w-6xl mx-auto">
                {/* Creator Section */}
                <section className="mb-8">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center">
                        <Star className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-pink-500" />
                        {t('creatorFollow.title')}
                    </h2>

                    <div className="space-y-3">
                        {creators.map((creator, index) => (
                            <motion.div
                                key={creator.id}
                                whileHover={{ scale: 1.005 }}
                                className="bg-white rounded-xl p-3 border border-gray-200 hover:shadow-sm transition-all"
                                data-testid={`creator-card-${creator.id}`}
                            >
                                <div className="flex items-center gap-2.5">
                                    {/* ランキングバッジ - 数字表示 */}
                                    <div className={`w-10 h-10 rounded-full ${getRankBadgeColor(index + 1)} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                        <span className="text-sm font-bold">{index + 1}</span>
                                    </div>

                                    {/* アバターと認証マーク */}
                                    <div className="relative flex-shrink-0">
                                        <img
                                            src={creator.avatar}
                                            alt={creator.name}
                                            className="w-11 h-11 rounded-full object-cover"
                                        />
                                        {creator.isVerified && (
                                            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                                                <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                                            </div>
                                        )}
                                    </div>

                                    {/* クリエイター情報 */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-gray-800 text-sm truncate mb-0.5 leading-tight">
                                            {creator.name}
                                        </h3>

                                        <div className="flex items-center gap-2 text-xs">
                                            <div className="flex items-center gap-0.5 text-pink-500">
                                                <Heart size={12} className="fill-current" />
                                                <span className="font-medium">{creator.likes}</span>
                                            </div>
                                            <div className="text-gray-400">
                                                {creator.followers} フォロワー
                                            </div>
                                        </div>
                                    </div>

                                    {/* フォローボタン */}
                                    <button
                                        onClick={() => toggleFollow(creator.id)}
                                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border-2 flex items-center gap-1 flex-shrink-0 ${
                                            followingCreators.has(creator.id)
                                                ? "bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200"
                                                : "bg-white border-pink-500 text-pink-500 hover:bg-pink-50"
                                        }`}
                                        data-testid={`follow-button-${creator.id}`}
                                    >
                                        <UserPlus size={14} />
                                        <UserPlus size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Recruit Banner */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-all"
                >
                    <img
                        src="/images/RECRUIT.png"
                        alt="Recruit Banner"
                        className="w-full h-auto object-cover"
                    />
                </motion.div>
            </div>
        </div>
    );
};

export default CleanCreatorPage;
