import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Crown, Star, CheckCircle, Users, DollarSign, Shield, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';

const ExclusiveCreatorRegistrationPage = () => {
  const navigate = useNavigate();
  const [isRegistered, setIsRegistered] = useState(false);

  const benefits = [
    { icon: <Crown className="w-6 h-6 text-pink-500" />, title: "独占配信権", description: "Only-Uでしか見られない特別なコンテンツを配信" },
    { icon: <Star className="w-6 h-6 text-pink-500" />, title: "優先表示", description: "検索結果やおすすめで上位表示される" },
    { icon: <DollarSign className="w-6 h-6 text-pink-500" />, title: "高収益率", description: "通常より高い収益率で収入を最大化" },
    { icon: <Shield className="w-6 h-6 text-pink-500" />, title: "専用サポート", description: "24時間専用サポートで安心して活動" }
  ];

  const handleRegister = () => {
    setIsRegistered(true);
    setTimeout(() => {
      alert('Only-U独占クリエイター登録が完了しました！');
    }, 1000);
  };

  if (isRegistered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
            <ArrowLeft size={24} />
          </motion.button>
          <h1 className="text-2xl font-bold text-white">登録完了</h1>
        </motion.div>

        <div className="p-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl p-8 text-center shadow-xl border-2 border-pink-100">
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">登録完了！</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Only-U独占クリエイターとして登録されました。<br />
              専用のダッシュボードで活動を開始できます。
            </p>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/creator-dashboard')} className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all shadow-lg" data-testid="button-dashboard">
              ダッシュボードへ
            </motion.button>
          </motion.div>
        </div>

        <BottomNavigationWithCreator active="account" />
      </div>
    );
  }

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
          <h1 className="text-2xl font-bold text-white">独占クリエイター登録</h1>
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-8 text-center border-2 border-pink-200 shadow-xl relative overflow-hidden">
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 rounded-full blur-2xl" />
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="relative z-10">
            <Crown className="w-16 h-16 mx-auto mb-4 text-pink-600" />
          </motion.div>
          <h2 className="text-3xl font-bold text-pink-900 mb-3 relative z-10">Only-U独占クリエイター</h2>
          <p className="text-pink-800 font-medium relative z-10 text-lg">
            特別な特典とサポートで、あなたのクリエイター活動をサポートします
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-6 shadow-xl border-2 border-pink-100">
          <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center">
            <Sparkles className="w-6 h-6 mr-2 text-pink-500" />
            独占クリエイターの特典
          </h3>
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + index * 0.1 }} whileHover={{ scale: 1.02, x: 5 }} className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100">
                <div className="flex-shrink-0 mt-1">{benefit.icon}</div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg" data-testid={`text-benefit-title-${index}`}>{benefit.title}</h4>
                  <p className="text-gray-700 font-medium">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl p-6 shadow-xl border-2 border-pink-100">
          <h3 className="text-xl font-bold text-gray-900 mb-5">登録条件</h3>
          <div className="space-y-3">
            {['18歳以上であること', '身分証明書の提出', '月1回以上の投稿', '利用規約への同意'].map((req, idx) => (
              <div key={idx} className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center border border-green-300">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700 font-medium text-lg">{req}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleRegister} className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3" data-testid="button-register">
          <Crown className="w-6 h-6" />
          <span>独占クリエイターとして登録する</span>
        </motion.button>

        <div className="text-center text-sm text-gray-600 space-y-2 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold">登録により、利用規約とプライバシーポリシーに同意したものとみなされます。</p>
          <p>審査には1-3営業日かかる場合があります。</p>
        </div>
      </div>

      <BottomNavigationWithCreator active="account" />
    </div>
  );
};

export default ExclusiveCreatorRegistrationPage;
