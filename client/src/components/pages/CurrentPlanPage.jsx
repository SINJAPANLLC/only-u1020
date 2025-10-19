import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Check, 
  Star, 
  Calendar,
  CreditCard,
  Settings,
  AlertCircle,
  Crown,
  Zap,
  Download,
  Shield,
  Sparkles,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';

const CurrentPlanPage = () => {
  const navigate = useNavigate();
  const [showCancelModal, setShowCancelModal] = useState(false);

  const calculateServiceFee = (basePrice) => {
    const serviceFeeRate = 0.10;
    const taxRate = 0.10;
    const serviceFeeExcludingTax = Math.floor(basePrice * serviceFeeRate);
    const serviceFeeTax = Math.floor(serviceFeeExcludingTax * taxRate);
    const serviceFeeIncludingTax = serviceFeeExcludingTax + serviceFeeTax;
    return {
      basePrice,
      serviceFeeExcludingTax,
      serviceFeeTax,
      serviceFeeIncludingTax,
      totalAmount: basePrice + serviceFeeIncludingTax
    };
  };

  const [subscribedCreators] = useState([
    {
      id: 1,
      name: 'あやか',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      planName: 'プレミアムプラン',
      price: 2980,
      billingCycle: '月額',
      nextBillingDate: '2024-02-15',
      status: 'active',
      features: ['高画質動画視聴', '広告なし視聴', '限定コンテンツアクセス', 'DM機能'],
      usage: { videosWatched: 23, messagesSent: 5, lastActivity: '2024-01-20' }
    },
    {
      id: 2,
      name: 'みく',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      planName: 'VIPプラン',
      price: 5980,
      billingCycle: '月額',
      nextBillingDate: '2024-02-20',
      status: 'active',
      features: ['高画質動画視聴', '広告なし視聴', '限定コンテンツアクセス', 'DM機能', '早期アクセス', '専用コミュニティ'],
      usage: { videosWatched: 67, messagesSent: 12, lastActivity: '2024-01-19' }
    }
  ]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY', minimumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handleCancelPlan = () => {
    console.log('プランをキャンセルしました');
    setShowCancelModal(false);
  };

  const totalBasePrice = subscribedCreators.reduce((sum, creator) => sum + creator.price, 0);
  const totalServiceFee = subscribedCreators.reduce((sum, creator) => {
    const feeCalculation = calculateServiceFee(creator.price);
    return sum + feeCalculation.serviceFeeIncludingTax;
  }, 0);
  const totalAmount = totalBasePrice + totalServiceFee;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
          <ArrowLeft size={24} />
        </motion.button>
        <div className="flex items-center">
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
            <Star className="w-7 h-7 text-white mr-3" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">加入中のプラン</h1>
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-6 border-2 border-pink-200 shadow-xl relative overflow-hidden">
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 rounded-full blur-2xl" />
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div>
              <h2 className="text-xl font-bold text-pink-900">加入中のサブスク</h2>
              <p className="text-pink-700 font-medium">{subscribedCreators.length}人のクリエイター</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-pink-900" data-testid="text-total-amount">{formatCurrency(totalAmount)}</p>
              <p className="text-pink-700 font-medium">/月合計</p>
              <p className="text-xs text-pink-600 font-semibold mt-1" data-testid="text-fee-breakdown">基本: {formatCurrency(totalBasePrice)} + 手数料: {formatCurrency(totalServiceFee)}</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-4">
          {subscribedCreators.map((creator, index) => (
            <motion.div key={creator.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.02, y: -2 }} className="bg-white border-2 border-pink-100 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center space-x-4 mb-4">
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}>
                  <img src={creator.avatar} alt={creator.name} className="w-16 h-16 rounded-full object-cover border-2 border-pink-200 shadow-md" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900" data-testid={`text-creator-name-${creator.id}`}>{creator.name}</h3>
                  <p className="text-pink-600 font-semibold" data-testid={`text-plan-name-${creator.id}`}>{creator.planName}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="bg-gradient-to-r from-green-100 to-green-200 text-green-800 text-xs px-3 py-1 rounded-full font-bold border border-green-300" data-testid={`text-status-${creator.id}`}>
                      {creator.status === 'active' ? 'アクティブ' : '停止中'}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent" data-testid={`text-price-${creator.id}`}>{formatCurrency(creator.price)}</p>
                  <p className="text-sm text-gray-500 font-medium">/{creator.billingCycle}</p>
                </div>
              </div>

              <div className="border-t-2 border-pink-100 pt-4 mb-4">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center"><Check className="w-5 h-5 mr-2 text-pink-500" />プラン特典</h4>
                <div className="grid grid-cols-2 gap-2">
                  {creator.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm text-gray-700"><div className="w-2 h-2 bg-pink-400 rounded-full"></div><span data-testid={`text-feature-${creator.id}-${idx}`}>{feature}</span></div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-100">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div><p className="text-2xl font-bold text-pink-600" data-testid={`text-videos-watched-${creator.id}`}>{creator.usage.videosWatched}</p><p className="text-xs text-gray-600 font-medium">視聴数</p></div>
                  <div><p className="text-2xl font-bold text-purple-600" data-testid={`text-messages-sent-${creator.id}`}>{creator.usage.messagesSent}</p><p className="text-xs text-gray-600 font-medium">メッセージ</p></div>
                  <div><p className="text-xs font-bold text-gray-900" data-testid={`text-last-activity-${creator.id}`}>{creator.usage.lastActivity}</p><p className="text-xs text-gray-600 font-medium">最終活動</p></div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2 text-gray-600"><Calendar className="w-4 h-4" /><span>次回更新: {formatDate(creator.nextBillingDate)}</span></div>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowCancelModal(true)} className="text-red-600 hover:text-red-700 font-bold flex items-center space-x-1" data-testid={`button-cancel-${creator.id}`}>
                  <X className="w-4 h-4" />
                  <span>解約</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-pink-100 to-purple-100 border-2 border-pink-200 rounded-2xl p-6">
          <div className="flex items-start space-x-4">
            <Sparkles className="w-6 h-6 text-pink-600 mt-1" />
            <div>
              <h4 className="font-bold text-pink-900 mb-2 text-lg">プランについて</h4>
              <ul className="text-base text-pink-800 space-y-2">
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" />いつでも解約可能（違約金なし）</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" />次回更新日まで特典を利用可能</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" />再加入もいつでも可能です</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showCancelModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCancelModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-sm">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><AlertCircle className="w-8 h-8 text-red-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">プランを解約しますか？</h3>
                <p className="text-gray-600">解約後も次回更新日まで特典を利用できます</p>
              </div>
              <div className="space-y-3">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleCancelPlan} className="w-full bg-red-600 text-white py-4 rounded-xl font-bold hover:bg-red-700 transition-all">解約する</motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowCancelModal(false)} className="w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-all">キャンセル</motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <BottomNavigationWithCreator active="account" />
    </div>
  );
};

export default CurrentPlanPage;
