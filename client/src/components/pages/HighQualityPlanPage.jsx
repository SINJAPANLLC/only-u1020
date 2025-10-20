import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Check, 
  Star, 
  Crown,
  CreditCard
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';

const HighQualityPlanPage = () => {
  const navigate = useNavigate();
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  
  const basePrice = 980;
  const taxRate = 0.10;
  const priceExcludingTax = Math.floor(basePrice / (1 + taxRate));
  const tax = basePrice - priceExcludingTax;
  const totalAmount = basePrice;

  const plans = [
    {
      id: 'monthly',
      name: '月額プラン',
      price: 980,
      originalPrice: null,
      discount: null,
      features: [
        '4K画質動画視聴'
      ],
      popular: true
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
          <ArrowLeft size={24} />
        </motion.button>
        <div className="flex items-center">
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
            <Crown className="w-7 h-7 text-white mr-3" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">高画質プラン</h1>
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-pink-200 shadow-xl">
            <Crown className="w-10 h-10 text-pink-600" />
          </motion.div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent mb-2">高画質プラン</h2>
          <p className="text-gray-600 font-medium">最高品質の動画を広告なしでお楽しみください</p>
        </motion.div>

        {plans.map((plan, index) => (
          <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="bg-white border-2 border-pink-100 rounded-2xl p-6 shadow-xl">
            {plan.popular && (
              <div className="mb-4">
                <span className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold inline-flex items-center space-x-2">
                  <Star className="w-4 h-4" />
                  <span>人気プラン</span>
                </span>
              </div>
            )}
            <h3 className="text-2xl font-bold text-gray-900 mb-2" data-testid="text-plan-name">{plan.name}</h3>
            <div className="flex items-baseline space-x-2 mb-6">
              <span className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent" data-testid="text-plan-price">{formatCurrency(plan.price)}</span>
              <span className="text-gray-600 font-medium">/月</span>
            </div>
            <div className="space-y-3 mb-6">
              {plan.features.map((feature, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + idx * 0.05 }} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center border border-pink-200">
                    <Check className="w-4 h-4 text-pink-600" />
                  </div>
                  <span className="text-gray-700 font-medium" data-testid={`text-feature-${idx}`}>{feature}</span>
                </motion.div>
              ))}
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowPaymentDetails(true)} className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all shadow-lg flex items-center justify-center space-x-3" data-testid="button-subscribe">
              <CreditCard className="w-6 h-6" />
              <span>今すぐ登録する</span>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {showPaymentDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50" onClick={() => setShowPaymentDetails(false)}>
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-t-3xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">お支払い詳細</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between"><span className="text-gray-600">月額料金（税抜）</span><span className="font-bold">{formatCurrency(priceExcludingTax)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">消費税（10%）</span><span className="font-bold">{formatCurrency(tax)}</span></div>
              <div className="border-t-2 border-pink-100 pt-3 flex justify-between"><span className="text-lg font-bold">合計（税込）</span><span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent" data-testid="text-total-amount">{formatCurrency(totalAmount)}</span></div>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all">
              支払いへ進む
            </motion.button>
          </motion.div>
        </div>
      )}

      <BottomNavigationWithCreator active="account" />
    </div>
  );
};

export default HighQualityPlanPage;
