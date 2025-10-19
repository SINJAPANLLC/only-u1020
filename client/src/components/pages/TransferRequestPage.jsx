import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, DollarSign, Send, CheckCircle, AlertCircle, Calendar, CreditCard, Sparkles, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';

const TransferRequestPage = () => {
  const navigate = useNavigate();
  const [transferAmount, setTransferAmount] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const availableBalance = 458900;
  const minimumTransfer = 10000;
  const transferFee = 550;

  const recentTransfers = [
    { id: 1, date: '2024-01-15', amount: 250000, status: 'completed', bank: 'みずほ銀行' },
    { id: 2, date: '2024-01-01', amount: 180000, status: 'completed', bank: 'みずほ銀行' },
    { id: 3, date: '2023-12-15', amount: 320000, status: 'completed', bank: 'みずほ銀行' }
  ];

  const formatCurrency = (amount) => new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY', minimumFractionDigits: 0 }).format(amount);
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300';
      case 'pending': return 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border-yellow-300';
      default: return 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border-gray-300';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return '振込完了';
      case 'pending': return '処理中';
      default: return '不明';
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowConfirm(false);
      setIsCompleted(true);
    }, 2000);
  };

  const requestedAmount = parseInt(transferAmount) || 0;
  const netAmount = requestedAmount - transferFee;

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
            <ArrowLeft size={24} />
          </motion.button>
          <h1 className="text-2xl font-bold text-white">申請完了</h1>
        </motion.div>

        <div className="p-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl p-8 text-center shadow-xl border-2 border-pink-100">
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">振込申請完了！</h2>
            <p className="text-gray-600 mb-6 text-lg">
              振込申請を受け付けました。<br />
              2-3営業日以内に指定口座へ振り込まれます。
            </p>
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-100 mb-6">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(netAmount)}</p>
              <p className="text-sm text-gray-600 font-medium">振込金額（手数料差引後）</p>
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/sales-management')} className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all shadow-lg" data-testid="button-sales">
              売上管理へ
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
            <Send className="w-7 h-7 text-white mr-3" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">振込申請</h1>
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-6 shadow-xl border-2 border-pink-200 relative overflow-hidden">
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 rounded-full blur-2xl" />
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-pink-900 mb-3 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2" />
              利用可能残高
            </h3>
            <p className="text-4xl font-bold text-pink-900 mb-2" data-testid="text-available-balance">{formatCurrency(availableBalance)}</p>
            <p className="text-sm text-pink-700 font-medium">最低振込金額: {formatCurrency(minimumTransfer)}</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-6 shadow-xl border-2 border-pink-100 space-y-5">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Sparkles className="w-6 h-6 mr-2 text-pink-500" />
            振込金額
          </h3>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">振込希望金額 *</label>
            <div className="relative">
              <input type="number" value={transferAmount} onChange={(e) => setTransferAmount(e.target.value)} className="w-full px-4 py-4 border-2 border-pink-100 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent font-bold text-xl" placeholder="金額を入力" min={minimumTransfer} max={availableBalance} data-testid="input-amount" />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold text-lg">円</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-100 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-gray-700 font-medium">振込希望金額</span><span className="font-bold" data-testid="text-requested-amount">{formatCurrency(requestedAmount)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-700 font-medium">振込手数料</span><span className="font-bold" data-testid="text-fee">{formatCurrency(transferFee)}</span></div>
            <div className="border-t-2 border-pink-200 pt-2 flex justify-between"><span className="font-bold text-lg">差引振込金額</span><span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent" data-testid="text-net-amount">{formatCurrency(netAmount)}</span></div>
          </div>

          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowConfirm(true)} disabled={requestedAmount < minimumTransfer || requestedAmount > availableBalance} className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed" data-testid="button-request">
            <Send className="w-6 h-6" />
            <span>振込を申請する</span>
          </motion.button>
        </motion.div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-gray-900">振込履歴</h3>
          {recentTransfers.map((transfer, index) => (
            <motion.div key={transfer.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + index * 0.05 }} whileHover={{ scale: 1.02, y: -2 }} className="bg-white rounded-2xl p-5 shadow-lg border-2 border-pink-100">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-bold text-gray-900 text-lg" data-testid={`text-bank-${transfer.id}`}>{transfer.bank}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(transfer.status)}`} data-testid={`text-status-${transfer.id}`}>{getStatusText(transfer.status)}</span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium flex items-center" data-testid={`text-date-${transfer.id}`}><Calendar className="w-4 h-4 mr-1" />{formatDate(transfer.date)}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent" data-testid={`text-amount-${transfer.id}`}>{formatCurrency(transfer.amount)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-blue-100 to-blue-200 border-2 border-blue-300 rounded-2xl p-6">
          <div className="flex items-start space-x-4">
            <AlertCircle className="w-6 h-6 text-blue-700 mt-1" />
            <div>
              <h4 className="font-bold text-blue-900 mb-2 text-lg">振込について</h4>
              <ul className="text-base text-blue-800 space-y-2">
                <li>• 振込は2-3営業日以内に処理されます</li>
                <li>• 振込手数料（{formatCurrency(transferFee)}）が差し引かれます</li>
                <li>• 最低振込金額は{formatCurrency(minimumTransfer)}です</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => !isSubmitting && setShowConfirm(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-sm">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4"><Send className="w-8 h-8 text-pink-600" /></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">振込申請の確認</h3>
                <p className="text-gray-600 mb-4">以下の金額で振込申請を行います</p>
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-100">
                  <p className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">{formatCurrency(netAmount)}</p>
                  <p className="text-xs text-gray-500 mt-1">（手数料{formatCurrency(transferFee)}差引後）</p>
                </div>
              </div>
              <div className="space-y-3">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSubmit} disabled={isSubmitting} className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center space-x-2" data-testid="button-confirm">
                  {isSubmitting ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                      <span>処理中...</span>
                    </>
                  ) : (
                    <span>申請する</span>
                  )}
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowConfirm(false)} disabled={isSubmitting} className="w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-all">キャンセル</motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <BottomNavigationWithCreator active="account" />
    </div>
  );
};

export default TransferRequestPage;
