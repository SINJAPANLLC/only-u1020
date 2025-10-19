import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Creator from './Ranking/Creators';
import RankingPosts from './Ranking/Posts';
import BottomNavigation from '../BottomNavigation';
import { useTranslation } from 'react-i18next';
import { Trophy, TrendingUp, Award, Star } from 'lucide-react';

const RankingPage = () => {
    const [activeTab, setActiveTab] = useState('Post');
    const [activeTimeFilter, setActiveTimeFilter] = useState('Daily');
    const { t } = useTranslation();

    const tabs = [
        { id: 'Post', label: t('rankingPage.tabs.post'), icon: Trophy },
        { id: 'Creator', label: t('rankingPage.tabs.creator'), icon: Award },
    ];
    const timeFilters = [
        { id: 'Daily', label: t('rankingPage.time.daily') },
        { id: 'Weekly', label: t('rankingPage.time.weekly') },
        { id: 'Monthly', label: t('rankingPage.time.monthly') },
        { id: 'AllTime', label: t('rankingPage.time.allTime') },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pb-20">
            {/* Header with gradient */}
            <div className="relative bg-gradient-to-br from-pink-600 via-pink-500 to-purple-600 pt-8 pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 px-6"
                >
                    <div className="flex items-center justify-center mb-2">
                        <TrendingUp className="w-8 h-8 text-white mr-3" />
                        <h1 className="text-white text-3xl font-bold">ランキング</h1>
                    </div>
                    <p className="text-white/80 text-sm text-center">人気コンテンツをチェック</p>
                </motion.div>
                
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/20 rounded-full blur-3xl"></div>
            </div>

            {/* Tabs - overlapping header */}
            <div className="sticky top-0 z-50 -mt-12 px-4">
                <motion.div 
                    className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-1.5 shadow-2xl"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="flex items-center justify-center space-x-2">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <motion.button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    whileTap={{ scale: 0.95 }}
                                    className={`flex-1 relative px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                                        activeTab === tab.id
                                            ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                                            : 'text-white/70 hover:text-white'
                                    }`}
                                >
                                    <div className="flex items-center justify-center">
                                        <Icon className="w-4 h-4 mr-2" />
                                        {tab.label}
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            {/* Time Filter Tabs */}
            <div className="sticky top-20 z-40 px-4 mt-4">
                <motion.div 
                    className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="flex items-center justify-center space-x-1 overflow-x-auto">
                        {timeFilters.map((filter, index) => (
                            <motion.button
                                key={filter.id}
                                onClick={() => setActiveTimeFilter(filter.id)}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + index * 0.1 }}
                                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                                    activeTimeFilter === filter.id
                                        ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                                        : 'text-white/60 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                {filter.label}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Tab Content */}
            <motion.div 
                className="pt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                {activeTab === 'Post' && (
                    <div className="max-w-6xl mx-auto px-4">
                        <RankingPosts activeTimeFilter={activeTimeFilter} />
                    </div>
                )}
                {activeTab === 'Creator' && (
                    <div className="max-w-6xl mx-auto px-4">
                        <Creator activeTimeFilter={activeTimeFilter} />
                    </div>
                )}
            </motion.div>

            {/* Bottom Navigation */}
            <BottomNavigation active="Ranking" />
        </div>
    );
};

export default RankingPage;
