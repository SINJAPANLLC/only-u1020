import React from "react";
import { Home, Star, Crown, User, MessageCircle, Plus, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useUnreadMessages } from "../context/UnreadMessagesContext";
import { useCreator } from "../context/CreatorContext";

const BottomNavigationWithCreator = ({ active = "Home" }) => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { unreadCount } = useUnreadMessages();
    const { canCreatePosts, canAccessDashboard } = useCreator();

    // 基本のナビゲーション項目
    const baseItems = [
        { icon: Home, key: "home", onClick: () => navigate("/") },
        { icon: Star, key: "feed", onClick: () => navigate("/feed") },
        { icon: Crown, key: "ranking", onClick: () => navigate("/rankingpage") },
        { icon: MessageCircle, key: "messages", onClick: () => navigate("/messages") },
        { icon: User, key: "account", onClick: () => navigate("/account") },
    ];

    // クリエイター用の追加項目
    const creatorItems = [
        { icon: Plus, key: "create", onClick: () => navigate("/create-post") },
        { icon: BarChart3, key: "dashboard", onClick: () => navigate("/creator-dashboard") },
    ];

    // クリエイターが承認されている場合のみ追加項目を含める
    const items = canCreatePosts ? [...baseItems, ...creatorItems] : baseItems;

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 shadow-lg">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-around py-2">
                    {items.map((item) => {
                        const isActive = active.toLowerCase() === item.key;
                        
                        return (
                            <motion.button
                                key={item.key}
                                onClick={item.onClick}
                                whileHover={{ scale: 1.15, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex flex-col items-center justify-center transition-all duration-200 relative min-w-[60px] max-w-[80px]"
                            >
                                <motion.div 
                                    className="relative"
                                    animate={isActive ? { 
                                        y: [0, -2, 0],
                                    } : {}}
                                    transition={{
                                        duration: 2,
                                        repeat: isActive ? Infinity : 0,
                                        ease: "easeInOut"
                                    }}
                                >
                                    {isActive ? (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute inset-0 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full blur-md opacity-50"
                                        />
                                    ) : null}
                                    
                                    <motion.div
                                        className={`relative p-2 rounded-full ${
                                            isActive 
                                                ? "bg-gradient-to-br from-pink-400 to-pink-600 text-white shadow-lg" 
                                                : "text-gray-500"
                                        }`}
                                        animate={isActive ? {
                                            boxShadow: [
                                                "0 4px 12px rgba(236, 72, 153, 0.3)",
                                                "0 6px 16px rgba(236, 72, 153, 0.4)",
                                                "0 4px 12px rgba(236, 72, 153, 0.3)"
                                            ]
                                        } : {}}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                    >
                                        <item.icon size={20} strokeWidth={2.5} />
                                    </motion.div>
                                    
                                    {/* Show unread count badge for messages */}
                                    {item.key === "messages" && unreadCount > 0 && (
                                        <motion.div 
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute -top-1 -right-1 bg-gradient-to-br from-red-400 to-red-600 text-white text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-bold border-2 border-white shadow-md"
                                        >
                                            {unreadCount > 99 ? '99+' : unreadCount}
                                        </motion.div>
                                    )}
                                    {/* Show special badge for creator features */}
                                    {item.key === "create" && canCreatePosts && (
                                        <motion.div 
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full border-2 border-white shadow-md"
                                        />
                                    )}
                                    {item.key === "dashboard" && canAccessDashboard && (
                                        <motion.div 
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full border-2 border-white shadow-md"
                                        />
                                    )}
                                </motion.div>
                                <motion.span 
                                    className={`text-[10px] mt-1 font-medium text-center leading-tight ${
                                        isActive ? "text-pink-500" : "text-gray-500"
                                    }`}
                                    animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}
                                >
                                    {t(`navigation.${item.key}`)}
                                </motion.span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
};

export default BottomNavigationWithCreator;
