import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, FileText, MoreHorizontal, ChevronRight, Users, LogOut, Shield, Bell, CreditCard, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';
import { t } from 'i18next';

const AccountPage = () => {
    const navigate = useNavigate();

    const [showModal, setShowModal] = React.useState(false);

    const handleCancel = () => {
        setShowModal(true);
    }
    const handleRegisterModal = () => {
        setShowModal(true);
    }
    const handleNavigation = (path) => {
        if (path === 'home') {
            navigate('/');
        } else if (path === 'feed') {
            navigate('/feed');
        } else if (path === 'messages') {
            navigate('/messages');
        } else if (path === 'ranking') {
            navigate('/rankingpage');
        } else if (path === 'account') {
            navigate('/account');
        } else {
            navigate('/');
        }
    };

    const handleCreatePost = () => {
        navigate('/create-post');
    };

    const menuSections = [
        {
            icon: User,
            title: 'アカウント設定',
            items: [
                { label: '設定', path: '/settings', icon: Settings },
                { label: 'アカウントを切り替える', path: '/switch-account', icon: Users }
            ]
        },
        {
            icon: Shield,
            title: 'プライバシー・セキュリティ',
            items: [
                { label: 'Terms of Use', path: '/terms', icon: FileText },
                { label: 'Privacy Policy', path: '/privacy', icon: Shield },
                { label: 'Legal Notice', path: '/legal', icon: FileText },
                { label: 'Content Guidelines', path: '/guidelines', icon: FileText }
            ]
        },
        {
            icon: Bell,
            title: 'サポート',
            items: [
                { label: 'Help', path: '/settings/help', icon: Bell }
            ]
        }
    ];

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pb-24">
                {/* Header with gradient */}
                <div className="relative bg-gradient-to-br from-pink-600 via-pink-500 to-purple-600 pt-12 pb-24 px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="relative z-10"
                    >
                        <h1 className="text-white text-3xl font-bold mb-2">アカウント</h1>
                        <p className="text-white/80 text-sm">設定とプライバシー管理</p>
                    </motion.div>
                    
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/20 rounded-full blur-3xl"></div>
                </div>

                <div className="px-4 -mt-16 space-y-6">
                    {/* Notification Banners */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-gradient-to-r from-blue-500/20 to-blue-600/20 backdrop-blur-sm border border-blue-400/30 rounded-2xl p-4"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-blue-500/30 rounded-full flex items-center justify-center mr-3 backdrop-blur-sm">
                                    <CreditCard className="w-5 h-5 text-blue-300" />
                                </div>
                                <p className="text-sm text-blue-100 font-medium">
                                    {t('AccountPage.paymenttitle')}
                                </p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-blue-300" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-4"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-purple-500/30 rounded-full flex items-center justify-center mr-3 backdrop-blur-sm">
                                    <Bell className="w-5 h-5 text-purple-300" />
                                </div>
                                <p className="text-sm text-purple-100 font-medium">{t('AccountPage.noticeterm')}</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-purple-300" />
                        </div>
                    </motion.div>

                    {/* Menu Sections */}
                    {menuSections.map((section, sectionIndex) => (
                        <motion.div
                            key={sectionIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + sectionIndex * 0.1 }}
                        >
                            <div className="flex items-center mb-3 px-2">
                                <section.icon className="w-5 h-5 mr-2 text-pink-400" />
                                <h2 className="text-base font-bold text-white">{section.title}</h2>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                                {section.items.map((item, itemIndex) => (
                                    <motion.button
                                        key={itemIndex}
                                        whileTap={{ scale: 0.98 }}
                                        className={`w-full px-5 py-4 flex justify-between items-center text-white hover:bg-white/10 transition-colors ${
                                            itemIndex !== section.items.length - 1 ? 'border-b border-white/5' : ''
                                        }`}
                                        onClick={() => navigate(item.path)}
                                    >
                                        <div className="flex items-center">
                                            <item.icon className="w-5 h-5 mr-3 text-pink-400" />
                                            <span className="font-medium text-sm">{item.label}</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-400" />
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    ))}

                    {/* Logout Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <div className="flex items-center mb-3 px-2">
                            <LogOut className="w-5 h-5 mr-2 text-pink-400" />
                            <h2 className="text-base font-bold text-white">その他</h2>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                            <motion.button
                                whileTap={{ scale: 0.98 }}
                                className="w-full px-5 py-4 flex justify-between items-center text-white hover:bg-white/10 transition-colors"
                                onClick={() => navigate('/login')}
                            >
                                <div className="flex items-center">
                                    <LogOut className="w-5 h-5 mr-3 text-pink-400" />
                                    <span className="font-medium text-sm">Log in</span>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-400" />
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating Create Button */}
            <motion.button
                onClick={handleCancel}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-24 right-6 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-2xl z-50 border-2 border-white/20"
                aria-label="Create new post"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    />
                </svg>
            </motion.button>

            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-gradient-to-br from-gray-900 to-black rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <p className="text-white font-semibold mb-6 text-center text-lg">
                                クリエイターとして投稿するには登録が必要です
                            </p>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handleRegisterModal}
                                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-3 rounded-full w-full font-bold shadow-lg mb-3"
                            >
                                クリエイター登録
                            </motion.button>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={handleCreatePost}
                                className="bg-white/10 text-white py-3 rounded-full w-full font-semibold backdrop-blur-sm border border-white/20"
                            >
                                スキップ
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <BottomNavigationWithCreator activeTab="Account" handleNavigation={handleNavigation} />
        </>
    );
};

export default AccountPage;
