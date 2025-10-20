import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Building, 
  FileText, 
  Image as ImageIcon,
  Eye,
  AlertCircle
} from 'lucide-react';
import { db } from '../../../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

const CreatorApplicationManagement = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all'); // all, pending, approved, rejected
  const [rejectionReason, setRejectionReason] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // リアルタイムでクリエイター申請を取得
  useEffect(() => {
    const q = query(
      collection(db, 'creatorApplications'),
      orderBy('submittedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        submittedAt: doc.data().submittedAt?.toDate(),
        reviewedAt: doc.data().reviewedAt?.toDate(),
      }));
      setApplications(apps);
    });

    return () => unsubscribe();
  }, []);

  const handleApprove = async (application) => {
    if (!confirm(`${application.displayName}のクリエイター申請を承認しますか？`)) {
      return;
    }

    setIsProcessing(true);
    try {
      const response = await fetch('/api/approve-creator-application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: application.userId }),
      });

      if (!response.ok) {
        throw new Error('Failed to approve application');
      }

      alert('クリエイター申請を承認しました');
      setShowModal(false);
      setSelectedApplication(null);
    } catch (error) {
      console.error('Error approving application:', error);
      alert('承認に失敗しました。もう一度お試しください。');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async (application) => {
    if (!rejectionReason.trim()) {
      alert('拒否理由を入力してください');
      return;
    }

    if (!confirm(`${application.displayName}のクリエイター申請を拒否しますか？`)) {
      return;
    }

    setIsProcessing(true);
    try {
      const response = await fetch('/api/reject-creator-application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: application.userId,
          rejectionReason: rejectionReason.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to reject application');
      }

      alert('クリエイター申請を拒否しました');
      setShowModal(false);
      setSelectedApplication(null);
      setRejectionReason('');
    } catch (error) {
      console.error('Error rejecting application:', error);
      alert('拒否に失敗しました。もう一度お試しください。');
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return (
          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-bold flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            審査中
          </span>
        );
      case 'approved':
        return (
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-bold flex items-center">
            <CheckCircle className="w-4 h-4 mr-1" />
            承認済み
          </span>
        );
      case 'rejected':
        return (
          <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-bold flex items-center">
            <XCircle className="w-4 h-4 mr-1" />
            拒否
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
          クリエイター申請管理
        </h1>
        <p className="text-gray-600">クリエイター登録申請の承認・拒否を管理します</p>
      </div>

      {/* フィルター */}
      <div className="mb-6 flex space-x-3">
        {['all', 'pending', 'approved', 'rejected'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              filter === f
                ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            data-testid={`filter-${f}`}
          >
            {f === 'all' && 'すべて'}
            {f === 'pending' && '審査中'}
            {f === 'approved' && '承認済み'}
            {f === 'rejected' && '拒否'}
            <span className="ml-2 text-xs">
              ({applications.filter(a => f === 'all' || a.status === f).length})
            </span>
          </button>
        ))}
      </div>

      {/* 申請一覧 */}
      <div className="bg-white rounded-2xl shadow-lg border-2 border-pink-100 overflow-hidden">
        {filteredApplications.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-lg font-bold">申請がありません</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-pink-500 to-pink-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">申請者</th>
                  <th className="px-6 py-4 text-left font-bold">メール</th>
                  <th className="px-6 py-4 text-left font-bold">タイプ</th>
                  <th className="px-6 py-4 text-left font-bold">申請日</th>
                  <th className="px-6 py-4 text-left font-bold">ステータス</th>
                  <th className="px-6 py-4 text-left font-bold">アクション</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app) => (
                  <motion.tr
                    key={app.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-pink-100 hover:bg-pink-50"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-gray-900">{app.displayName}</p>
                        <p className="text-sm text-gray-600">{app.fullName}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{app.email}</td>
                    <td className="px-6 py-4">
                      {app.creatorType === 'individual' ? (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">個人</span>
                      ) : (
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">法人</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {app.submittedAt ? app.submittedAt.toLocaleDateString('ja-JP') : '-'}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(app.status)}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedApplication(app);
                          setShowModal(true);
                        }}
                        className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all flex items-center"
                        data-testid={`button-view-${app.id}`}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        詳細
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 詳細モーダル */}
      <AnimatePresence>
        {showModal && selectedApplication && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => !isProcessing && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* ヘッダー */}
              <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-6">
                <h2 className="text-2xl font-bold mb-2">{selectedApplication.displayName}</h2>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(selectedApplication.status)}
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* 基本情報 */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2 text-pink-500" />
                    基本情報
                  </h3>
                  <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
                    <div>
                      <p className="text-sm text-gray-600">氏名</p>
                      <p className="font-bold text-gray-900">{selectedApplication.fullName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">表示名</p>
                      <p className="font-bold text-gray-900">{selectedApplication.displayName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">メールアドレス</p>
                      <p className="font-bold text-gray-900">{selectedApplication.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">電話番号</p>
                      <p className="font-bold text-gray-900">{selectedApplication.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">生年月日</p>
                      <p className="font-bold text-gray-900">{selectedApplication.dateOfBirth}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">クリエイタータイプ</p>
                      <p className="font-bold text-gray-900">
                        {selectedApplication.creatorType === 'individual' ? '個人' : '法人'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 住所情報 */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-pink-500" />
                    住所情報
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-gray-700">
                      〒{selectedApplication.postalCode}<br />
                      {selectedApplication.prefecture} {selectedApplication.city}<br />
                      {selectedApplication.address}
                    </p>
                  </div>
                </div>

                {/* KYC書類 */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-pink-500" />
                    本人確認書類
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">身分証明書（表面）</p>
                      {selectedApplication.idFrontUrl && (
                        <a
                          href={selectedApplication.idFrontUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <img
                            src={selectedApplication.idFrontUrl}
                            alt="ID Front"
                            className="w-full h-48 object-cover rounded-lg border-2 border-pink-200 hover:border-pink-500 transition-all cursor-pointer"
                          />
                        </a>
                      )}
                    </div>
                    {selectedApplication.idBackUrl && (
                      <div>
                        <p className="text-sm text-gray-600 mb-2">身分証明書（裏面）</p>
                        <a
                          href={selectedApplication.idBackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <img
                            src={selectedApplication.idBackUrl}
                            alt="ID Back"
                            className="w-full h-48 object-cover rounded-lg border-2 border-pink-200 hover:border-pink-500 transition-all cursor-pointer"
                          />
                        </a>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-gray-600 mb-2">本人確認写真（セルフィー）</p>
                      {selectedApplication.selfieUrl && (
                        <a
                          href={selectedApplication.selfieUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <img
                            src={selectedApplication.selfieUrl}
                            alt="Selfie"
                            className="w-full h-48 object-cover rounded-lg border-2 border-pink-200 hover:border-pink-500 transition-all cursor-pointer"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* アクション（審査中の場合のみ） */}
                {selectedApplication.status === 'pending' && (
                  <div className="border-t-2 border-pink-100 pt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">審査アクション</h3>
                    
                    {/* 拒否理由入力 */}
                    <div className="mb-4">
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        拒否理由（拒否する場合のみ）
                      </label>
                      <textarea
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        placeholder="拒否する場合は理由を入力してください"
                        className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                        rows="3"
                        data-testid="input-rejection-reason"
                      />
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleReject(selectedApplication)}
                        disabled={isProcessing}
                        className="flex-1 bg-red-500 text-white py-4 rounded-xl font-bold hover:bg-red-600 transition-all disabled:opacity-50 flex items-center justify-center"
                        data-testid="button-reject"
                      >
                        <XCircle className="w-5 h-5 mr-2" />
                        {isProcessing ? '処理中...' : '拒否する'}
                      </button>
                      <button
                        onClick={() => handleApprove(selectedApplication)}
                        disabled={isProcessing}
                        className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
                        data-testid="button-approve"
                      >
                        <CheckCircle className="w-5 h-5 mr-2" />
                        {isProcessing ? '処理中...' : '承認する'}
                      </button>
                    </div>
                  </div>
                )}

                {/* 拒否理由表示（拒否済みの場合） */}
                {selectedApplication.status === 'rejected' && selectedApplication.rejectionReason && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-red-800 mb-2">拒否理由</h4>
                    <p className="text-red-700">{selectedApplication.rejectionReason}</p>
                  </div>
                )}

                {/* 閉じるボタン */}
                <div className="border-t-2 border-pink-100 pt-6">
                  <button
                    onClick={() => {
                      setShowModal(false);
                      setRejectionReason('');
                    }}
                    disabled={isProcessing}
                    className="w-full bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-all disabled:opacity-50"
                    data-testid="button-close"
                  >
                    閉じる
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CreatorApplicationManagement;
