import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Crown, Plus, Eye, Heart, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { t } from 'i18next';

const Creator = ({ activeTimeFilter }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/GenreNavigationSystem');
    };

    // Raw creator data by time period (unsorted)
    const creatorsDataRaw = {
        Daily: [
            {
                id: 1,
                name: "美咲ちゃん",
                avatar: "https://via.placeholder.com/120x120/ff69b4/ffffff?text=美咲",
                backgroundImage: "https://via.placeholder.com/400x200/ffd700/ffffff?text=Golden+Background",
                followers: "15.3K",
                likes: "12.4K",
                description: "毎日楽しい配信をお届けします♪",
                isVerified: true,
                plan: "見放題プラン",
                planPrice: "¥6,980",
                posts: "45",
                recommendation: "💙 見放題プラン 💙",
                purchaseAmount: 85000
            },
            {
                id: 2,
                name: "とうま【痩イキ オイルマッサージ】",
                avatar: "https://via.placeholder.com/50x50/87ceeb/ffffff?text=とう",
                backgroundImage: "https://via.placeholder.com/400x200/20b2aa/ffffff?text=Massage+Background",
                followers: "24.1K",
                likes: "27.1K",
                description: "痩イキ オイルマッサージの専門家",
                isVerified: false,
                plan: "マッサージプラン",
                planPrice: "¥8,980",
                posts: "67",
                recommendation: "💆 マッサージプラン 💆",
                purchaseAmount: 72000
            },
            {
                id: 3,
                name: "完全サロンの秘密_ALL単品",
                avatar: "https://via.placeholder.com/50x50/ffb6c1/ffffff?text=完全",
                backgroundImage: "https://via.placeholder.com/400x200/ff1493/ffffff?text=Adult+Background",
                followers: "10.3K",
                likes: "7.2K",
                description: "大人の魅力をお届けします",
                isVerified: true,
                plan: "プレミアムプラン",
                planPrice: "¥9,980",
                posts: "89",
                recommendation: "🌸 プレミアムプラン 🌸",
                purchaseAmount: 65000
            },
            {
                id: 4,
                name: "美魚spasm 🌸",
                avatar: "https://via.placeholder.com/50x50/dda0dd/ffffff?text=美魚",
                backgroundImage: "https://via.placeholder.com/400x200/9370db/ffffff?text=Cosplay+Background",
                followers: "23.7K",
                likes: "18.0K",
                description: "可愛いコスプレ配信♪",
                isVerified: true,
                plan: "コスプレプラン",
                planPrice: "¥5,980",
                posts: "123",
                recommendation: "👗 コスプレプラン 👗",
                purchaseAmount: 58000
            },
            {
                id: 5,
                name: "SNAPTOKYO【スナップトーキョー】",
                avatar: "https://via.placeholder.com/50x50/98fb98/ffffff?text=SNAP",
                backgroundImage: "https://via.placeholder.com/400x200/ffd700/ffffff?text=Chat+Background",
                followers: "18.1K",
                likes: "25.4K",
                description: "楽しいチャット配信中！",
                isVerified: false,
                plan: "チャットプラン",
                planPrice: "¥3,980",
                posts: "234",
                recommendation: "💬 チャットプラン 💬",
                purchaseAmount: 52000
            }
        ],
        Weekly: [
            {
                id: 1,
                name: "美咲ちゃん",
                avatar: "https://via.placeholder.com/120x120/ff69b4/ffffff?text=美咲",
                backgroundImage: "https://via.placeholder.com/400x200/ffd700/ffffff?text=Golden+Background",
                followers: "15.3K",
                likes: "12.4K",
                description: "毎日楽しい配信をお届けします♪",
                isVerified: true,
                plan: "見放題プラン",
                planPrice: "¥6,980",
                posts: "45",
                recommendation: "💙 見放題プラン 💙",
                purchaseAmount: 425000
            },
            {
                id: 6,
                name: "癒しのゆりか",
                avatar: "https://via.placeholder.com/50x50/48d1cc/ffffff?text=ゆり",
                backgroundImage: "https://via.placeholder.com/400x200/20b2aa/ffffff?text=Massage+Background",
                followers: "18.3K",
                likes: "22.5K",
                description: "癒しのマッサージをお届け",
                isVerified: true,
                plan: "マッサージプラン",
                planPrice: "¥7,980",
                posts: "56",
                recommendation: "💆 マッサージプラン 💆",
                purchaseAmount: 385000
            },
            {
                id: 7,
                name: "リラックス★みお",
                avatar: "https://via.placeholder.com/50x50/40e0d0/ffffff?text=みお",
                backgroundImage: "https://via.placeholder.com/400x200/40e0d0/ffffff?text=Relax+Background",
                followers: "15.7K",
                likes: "19.2K",
                description: "リラックスタイムをお届け",
                isVerified: false,
                plan: "リラックスプラン",
                planPrice: "¥6,480",
                posts: "78",
                recommendation: "✨ リラックスプラン ✨",
                purchaseAmount: 342000
            },
            {
                id: 2,
                name: "とうま【痩イキ オイルマッサージ】",
                avatar: "https://via.placeholder.com/50x50/87ceeb/ffffff?text=とう",
                backgroundImage: "https://via.placeholder.com/400x200/20b2aa/ffffff?text=Massage+Background",
                followers: "24.1K",
                likes: "27.1K",
                description: "痩イキ オイルマッサージの専門家",
                isVerified: false,
                plan: "マッサージプラン",
                planPrice: "¥8,980",
                posts: "67",
                recommendation: "💆 マッサージプラン 💆",
                purchaseAmount: 298000
            },
            {
                id: 8,
                name: "大人の時間★あい",
                avatar: "https://via.placeholder.com/50x50/ff69b4/ffffff?text=あい",
                backgroundImage: "https://via.placeholder.com/400x200/ff1493/ffffff?text=Adult+Background",
                followers: "16.8K",
                likes: "31.2K",
                description: "大人の時間をお楽しみください",
                isVerified: true,
                plan: "プレミアムプラン",
                planPrice: "¥9,980",
                posts: "92",
                recommendation: "🌸 プレミアムプラン 🌸",
                purchaseAmount: 265000
            }
        ],
        Monthly: [
            {
                id: 1,
                name: "美咲ちゃん",
                avatar: "https://via.placeholder.com/120x120/ff69b4/ffffff?text=美咲",
                backgroundImage: "https://via.placeholder.com/400x200/ffd700/ffffff?text=Golden+Background",
                followers: "15.3K",
                likes: "12.4K",
                description: "毎日楽しい配信をお届けします♪",
                isVerified: true,
                plan: "見放題プラン",
                planPrice: "¥6,980",
                posts: "45",
                recommendation: "💙 見放題プラン 💙",
                purchaseAmount: 1825000
            },
            {
                id: 4,
                name: "美魚spasm 🌸",
                avatar: "https://via.placeholder.com/50x50/dda0dd/ffffff?text=美魚",
                backgroundImage: "https://via.placeholder.com/400x200/9370db/ffffff?text=Cosplay+Background",
                followers: "23.7K",
                likes: "18.0K",
                description: "可愛いコスプレ配信♪",
                isVerified: true,
                plan: "コスプレプラン",
                planPrice: "¥5,980",
                posts: "123",
                recommendation: "👗 コスプレプラン 👗",
                purchaseAmount: 1562000
            },
            {
                id: 5,
                name: "SNAPTOKYO【スナップトーキョー】",
                avatar: "https://via.placeholder.com/50x50/98fb98/ffffff?text=SNAP",
                backgroundImage: "https://via.placeholder.com/400x200/ffd700/ffffff?text=Chat+Background",
                followers: "18.1K",
                likes: "25.4K",
                description: "楽しいチャット配信中！",
                isVerified: false,
                plan: "チャットプラン",
                planPrice: "¥3,980",
                posts: "234",
                recommendation: "💬 チャットプラン 💬",
                purchaseAmount: 1328000
            },
            {
                id: 10,
                name: "アニメ★かな",
                avatar: "https://via.placeholder.com/50x50/ba55d3/ffffff?text=かな",
                backgroundImage: "https://via.placeholder.com/400x200/ba55d3/ffffff?text=Anime+Background",
                followers: "14.6K",
                likes: "42.1K",
                description: "アニメコスプレ配信",
                isVerified: true,
                plan: "コスプレプラン",
                planPrice: "¥6,480",
                posts: "156",
                recommendation: "🎀 コスプレプラン 🎀",
                purchaseAmount: 1185000
            },
            {
                id: 2,
                name: "とうま【痩イキ オイルマッサージ】",
                avatar: "https://via.placeholder.com/50x50/87ceeb/ffffff?text=とう",
                backgroundImage: "https://via.placeholder.com/400x200/20b2aa/ffffff?text=Massage+Background",
                followers: "24.1K",
                likes: "27.1K",
                description: "痩イキ オイルマッサージの専門家",
                isVerified: false,
                plan: "マッサージプラン",
                planPrice: "¥8,980",
                posts: "67",
                recommendation: "💆 マッサージプラン 💆",
                purchaseAmount: 982000
            }
        ],
        AllTime: [
            {
                id: 1,
                name: "美咲ちゃん",
                avatar: "https://via.placeholder.com/120x120/ff69b4/ffffff?text=美咲",
                backgroundImage: "https://via.placeholder.com/400x200/ffd700/ffffff?text=Golden+Background",
                followers: "15.3K",
                likes: "12.4K",
                description: "毎日楽しい配信をお届けします♪",
                isVerified: true,
                plan: "見放題プラン",
                planPrice: "¥6,980",
                posts: "45",
                recommendation: "💙 見放題プラン 💙",
                purchaseAmount: 8950000
            },
            {
                id: 4,
                name: "美魚spasm 🌸",
                avatar: "https://via.placeholder.com/50x50/dda0dd/ffffff?text=美魚",
                backgroundImage: "https://via.placeholder.com/400x200/9370db/ffffff?text=Cosplay+Background",
                followers: "23.7K",
                likes: "18.0K",
                description: "可愛いコスプレ配信♪",
                isVerified: true,
                plan: "コスプレプラン",
                planPrice: "¥5,980",
                posts: "123",
                recommendation: "👗 コスプレプラン 👗",
                purchaseAmount: 7285000
            },
            {
                id: 2,
                name: "とうま【痩イキ オイルマッサージ】",
                avatar: "https://via.placeholder.com/50x50/87ceeb/ffffff?text=とう",
                backgroundImage: "https://via.placeholder.com/400x200/20b2aa/ffffff?text=Massage+Background",
                followers: "24.1K",
                likes: "27.1K",
                description: "痩イキ オイルマッサージの専門家",
                isVerified: false,
                plan: "マッサージプラン",
                planPrice: "¥8,980",
                posts: "67",
                recommendation: "💆 マッサージプラン 💆",
                purchaseAmount: 6420000
            },
            {
                id: 5,
                name: "SNAPTOKYO【スナップトーキョー】",
                avatar: "https://via.placeholder.com/50x50/98fb98/ffffff?text=SNAP",
                backgroundImage: "https://via.placeholder.com/400x200/ffd700/ffffff?text=Chat+Background",
                followers: "18.1K",
                likes: "25.4K",
                description: "楽しいチャット配信中！",
                isVerified: false,
                plan: "チャットプラン",
                planPrice: "¥3,980",
                posts: "234",
                recommendation: "💬 チャットプラン 💬",
                purchaseAmount: 5875000
            },
            {
                id: 12,
                name: "おしゃべり★なな",
                avatar: "https://via.placeholder.com/50x50/ffeb3b/ffffff?text=なな",
                backgroundImage: "https://via.placeholder.com/400x200/ffeb3b/ffffff?text=Chat+Background",
                followers: "19.3K",
                likes: "54.7K",
                description: "おしゃべりが大好き！",
                isVerified: true,
                plan: "チャットプラン",
                planPrice: "¥4,280",
                posts: "198",
                recommendation: "💬 チャットプラン 💬",
                purchaseAmount: 4920000
            }
        ]
    };

    // Sort creators by purchaseAmount (highest first) and add rank
    const sortedCreators = useMemo(() => {
        const creators = [...(creatorsDataRaw[activeTimeFilter] || [])];
        return creators.sort((a, b) => b.purchaseAmount - a.purchaseAmount);
    }, [activeTimeFilter]);

    const topCreator = sortedCreators[0];
    const otherCreators = sortedCreators.slice(1);

    const TopCreatorCard = ({ creator, categoryTitle }) => (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 mb-4 relative"
            data-testid="card-top-creator"
        >
            {/* Ranking Badge */}
            <motion.div 
                className="absolute top-4 left-4 z-10"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                data-testid="rank-badge-1"
            >
                <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white text-lg font-bold px-4 py-2 rounded-full shadow-lg">
                    1位
                </div>
            </motion.div>

            {/* Background Image Header */}
            <div
                className="relative h-40 sm:h-48 bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-400"
                style={{
                    backgroundImage: `linear-gradient(135deg, rgba(251, 191, 36, 0.9), rgba(251, 146, 60, 0.9)), url(${creator.backgroundImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                {/* Animated Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                {/* Profile Image */}
                <motion.div 
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    <div className="relative">
                        <motion.img
                            src={creator.avatar}
                            alt={creator.name}
                            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white shadow-2xl"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                            data-testid={`img-avatar-${creator.id}`}
                        />
                        {creator.isVerified && (
                            <motion.div 
                                className="absolute -top-1 -right-1 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-full p-1.5 shadow-lg"
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                data-testid={`verified-badge-${creator.id}`}
                            >
                                <Crown className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Profile Content */}
            <div className="pt-14 sm:pt-16 pb-4 px-4 text-center">
                <motion.h3 
                    className="text-xl sm:text-2xl font-bold text-gray-900 mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    data-testid={`text-creator-name-${creator.id}`}
                >
                    {creator.name}
                </motion.h3>

                <motion.div 
                    className="flex items-center justify-center space-x-6 text-sm mb-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <motion.div 
                        className="flex items-center space-x-1.5"
                        whileHover={{ scale: 1.1 }}
                        data-testid={`count-likes-${creator.id}`}
                    >
                        <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
                        <span className="font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">{creator.likes}</span>
                    </motion.div>
                    <motion.div 
                        className="flex items-center space-x-1.5"
                        whileHover={{ scale: 1.1 }}
                        data-testid={`count-followers-${creator.id}`}
                    >
                        <Users className="w-5 h-5 text-pink-500 fill-pink-500" />
                        <span className="font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">{creator.followers}</span>
                        <span className="text-gray-500 text-xs">{t('creatorPage.followers')}</span>
                    </motion.div>
                </motion.div>

                <motion.p 
                    className="text-sm text-gray-600 mb-4 px-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    data-testid={`text-description-${creator.id}`}
                >
                    {creator.description}
                </motion.p>

                {/* Recommendation Box */}
                <motion.div 
                    className="bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-200 rounded-xl p-4 mb-4 mx-2 shadow-sm"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    data-testid={`plan-box-${creator.id}`}
                >
                    <div className="text-sm font-bold bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent mb-1">
                        {t('creatorPage.recommended')}
                    </div>
                    <div className="text-sm text-pink-700 font-semibold mb-2" data-testid={`text-recommendation-${creator.id}`}>
                        {creator.recommendation}
                    </div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent mb-1" data-testid={`text-plan-price-${creator.id}`}>
                        {creator.planPrice}
                        <span className="text-sm font-normal text-gray-500">/{t('creatorPage.monthly')}</span>
                    </div>
                    <div className="text-xs font-semibold text-pink-600" data-testid={`count-posts-${creator.id}`}>{t('creatorPage.posts')}: {creator.posts}</div>
                </motion.div>

                {/* Subscribe Button */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-3 rounded-xl text-base font-bold hover:from-pink-600 hover:to-pink-700 transition-all shadow-lg shadow-pink-200 flex items-center justify-center space-x-2"
                    data-testid={`button-subscribe-${creator.id}`}
                >
                    <Plus className="w-5 h-5" />
                    <span>{t('creatorPage.subscribe')}</span>
                </motion.button>
            </div>
        </motion.div>
    );

    const CreatorListItem = ({ creator, rank }) => (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02, x: 5 }}
            transition={{ duration: 0.2 }}
            className="flex items-center space-x-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md mb-2"
            data-testid={`card-creator-${creator.id}`}
        >
            <motion.div 
                className="flex-shrink-0"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
            >
                <div className="bg-gradient-to-br from-pink-400 to-pink-600 text-white text-sm font-bold px-2.5 py-1.5 rounded-full w-10 h-10 flex items-center justify-center shadow-md" data-testid={`rank-badge-${rank}`}>
                    {rank}位
                </div>
            </motion.div>

            <motion.div
                className="relative flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
            >
                <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-pink-200 shadow-md"
                    data-testid={`img-avatar-${creator.id}`}
                />
                {creator.isVerified && (
                    <div className="absolute -top-0.5 -right-0.5 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-full p-0.5 shadow-md" data-testid={`verified-badge-${creator.id}`}>
                        <Crown className="w-3 h-3 fill-white" />
                    </div>
                )}
            </motion.div>

            <div className="flex-1 min-w-0">
                <motion.h4 
                    className="text-sm sm:text-base font-bold text-gray-900 truncate mb-1"
                    whileHover={{ scale: 1.02 }}
                    data-testid={`text-creator-name-${creator.id}`}
                >
                    {creator.name}
                </motion.h4>
                <div className="flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-1" data-testid={`count-followers-${creator.id}`}>
                        <Users className="w-3.5 h-3.5 text-pink-500" />
                        <span className="font-semibold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">{creator.followers}</span>
                    </div>
                    <div className="flex items-center space-x-1" data-testid={`count-likes-${creator.id}`}>
                        <Heart className="w-3.5 h-3.5 text-pink-500" />
                        <span className="font-semibold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">{creator.likes}</span>
                    </div>
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-bold hover:from-pink-600 hover:to-pink-700 transition-all shadow-md shadow-pink-200"
                data-testid={`button-subscribe-${creator.id}`}
            >
                {t('creatorPage.subscribe')}
            </motion.button>
        </motion.div>
    );

    return (
        <div className="space-y-6 pb-6">
            {/* Overall Ranking Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <div className="flex items-center space-x-2 mb-4 px-2" data-testid="section-overall-ranking">
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Crown className="w-6 h-6 text-pink-600 fill-pink-600" />
                    </motion.div>
                    <h2 className="text-lg font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
                        {t('creatorPage.overallRanking')}
                    </h2>
                </div>

                {/* Top Creator Card */}
                {topCreator && <TopCreatorCard creator={topCreator} categoryTitle={t('creatorPage.overallRanking')} />}

                {/* Other Creators List */}
                <div className="space-y-2">
                    {otherCreators.map((creator, index) => (
                        <CreatorListItem 
                            key={creator.id} 
                            creator={creator} 
                            rank={index + 2}
                        />
                    ))}
                </div>

                {/* Show All Button */}
                <motion.button
                    onClick={handleClick}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white py-3 rounded-xl font-bold hover:from-pink-600 hover:to-pink-700 transition-all shadow-lg shadow-pink-200 flex items-center justify-center space-x-2"
                    data-testid="button-show-all-creators"
                >
                    <Eye className="w-5 h-5" />
                    <span>{t('creatorPage.seeAll')}</span>
                </motion.button>
            </motion.div>
        </div>
    );
};

export default Creator;
