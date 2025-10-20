import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Crown, Star, CheckCircle, Upload, Calendar, MapPin, User, Mail, Phone, Building, Sparkles, Shield, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';
import { useAuth } from '../../context/AuthContext';
import { db, storage } from '../../firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const CreatorRegistrationPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null); // null, 'pending', 'approved', 'rejected'
  
  const [formData, setFormData] = useState({
    // 基本情報
    fullName: '',
    displayName: '',
    email: currentUser?.email || '',
    phone: '',
    dateOfBirth: '',
    
    // 住所情報
    postalCode: '',
    prefecture: '',
    city: '',
    address: '',
    
    // クリエイター情報
    creatorType: 'individual', // individual or business
    businessName: '',
    
    // 身分証明書
    idType: 'drivers_license', // drivers_license, passport, residence_card
    idFrontImage: null,
    idBackImage: null,
    selfieImage: null,
    
    // 同意事項
    agreeTerms: false,
    agreePrivacy: false,
    agreeAge: false,
  });

  const [uploadProgress, setUploadProgress] = useState({});

  // 既存の申請状態を確認
  useEffect(() => {
    const checkApplicationStatus = async () => {
      if (!currentUser) return;
      
      try {
        const appRef = doc(db, 'creatorApplications', currentUser.uid);
        const appDoc = await getDoc(appRef);
        
        if (appDoc.exists()) {
          setApplicationStatus(appDoc.data().status);
        }
      } catch (error) {
        console.error('Error checking application status:', error);
      }
    };
    
    checkApplicationStatus();
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileUpload = async (e, fieldName) => {
    const file = e.target.files[0];
    if (!file) return;

    // ファイルサイズチェック（10MB以下）
    if (file.size > 10 * 1024 * 1024) {
      alert('ファイルサイズは10MB以下にしてください');
      return;
    }

    setFormData(prev => ({
      ...prev,
      [fieldName]: file
    }));
  };

  const uploadFile = async (file, path) => {
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  };

  const handleSubmit = async () => {
    if (!currentUser) {
      alert('ログインが必要です');
      navigate('/login');
      return;
    }

    // バリデーション
    if (!formData.fullName || !formData.displayName || !formData.phone || !formData.dateOfBirth) {
      alert('必須項目を入力してください');
      return;
    }

    if (!formData.agreeTerms || !formData.agreePrivacy || !formData.agreeAge) {
      alert('すべての同意事項にチェックしてください');
      return;
    }

    if (!formData.idFrontImage || !formData.selfieImage) {
      alert('身分証明書と本人確認写真をアップロードしてください');
      return;
    }

    setIsSubmitting(true);

    try {
      // 画像をアップロード
      const timestamp = Date.now();
      const idFrontUrl = await uploadFile(
        formData.idFrontImage,
        `kyc/${currentUser.uid}/id_front_${timestamp}.jpg`
      );
      
      const selfieUrl = await uploadFile(
        formData.selfieImage,
        `kyc/${currentUser.uid}/selfie_${timestamp}.jpg`
      );
      
      let idBackUrl = null;
      if (formData.idBackImage) {
        idBackUrl = await uploadFile(
          formData.idBackImage,
          `kyc/${currentUser.uid}/id_back_${timestamp}.jpg`
        );
      }

      // Firestore に申請データを保存
      const applicationData = {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        
        // 基本情報
        fullName: formData.fullName,
        displayName: formData.displayName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        
        // 住所情報
        postalCode: formData.postalCode,
        prefecture: formData.prefecture,
        city: formData.city,
        address: formData.address,
        
        // クリエイター情報
        creatorType: formData.creatorType,
        businessName: formData.businessName || null,
        
        // KYC書類
        idType: formData.idType,
        idFrontUrl,
        idBackUrl,
        selfieUrl,
        
        // ステータス
        status: 'pending',
        submittedAt: serverTimestamp(),
        reviewedAt: null,
        reviewedBy: null,
        rejectionReason: null,
      };

      await setDoc(doc(db, 'creatorApplications', currentUser.uid), applicationData);
      
      setApplicationStatus('pending');
      alert('クリエイター登録申請を送信しました！審査結果をお待ちください。');
      
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('申請の送信に失敗しました。もう一度お試しください。');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 申請済み・承認済み・拒否済みの画面
  if (applicationStatus === 'pending') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate('/account')} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
            <ArrowLeft size={24} />
          </motion.button>
          <h1 className="text-2xl font-bold text-white">審査中</h1>
        </motion.div>

        <div className="p-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl p-8 text-center shadow-xl border-2 border-yellow-100">
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <AlertCircle className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">審査中</h2>
            <p className="text-gray-600 mb-4 text-lg">
              クリエイター登録の申請を受け付けました。<br />
              審査には1-3営業日かかる場合があります。
            </p>
            <p className="text-sm text-gray-500 bg-blue-50 border border-blue-200 rounded-lg p-4">
              審査結果はメールでお知らせします。<br />
              それまでお待ちください。
            </p>
          </motion.div>
        </div>

        <BottomNavigationWithCreator active="account" />
      </div>
    );
  }

  if (applicationStatus === 'approved') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate('/account')} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
            <ArrowLeft size={24} />
          </motion.button>
          <h1 className="text-2xl font-bold text-white">承認済み</h1>
        </motion.div>

        <div className="p-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl p-8 text-center shadow-xl border-2 border-green-100">
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-3">承認完了！</h2>
            <p className="text-gray-600 mb-8 text-lg">
              クリエイターとして登録されました。<br />
              さっそく投稿を始めましょう！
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

  // クリエイター登録フォーム
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center z-10 shadow-lg">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate('/account')} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
          <ArrowLeft size={24} />
        </motion.button>
        <div className="flex items-center">
          <Crown className="w-7 h-7 text-white mr-3" />
          <h1 className="text-2xl font-bold text-white">クリエイターとして登録</h1>
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        {/* ヒーローセクション */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-8 text-center border-2 border-pink-200 shadow-xl">
          <Crown className="w-16 h-16 mx-auto mb-4 text-pink-600" />
          <h2 className="text-3xl font-bold text-pink-900 mb-3">クリエイターになろう</h2>
          <p className="text-pink-800 font-medium text-lg">
            Only-Uでコンテンツを配信して収益化
          </p>
        </motion.div>

        {/* ステップインジケーター */}
        <div className="flex items-center justify-center space-x-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {s}
              </div>
              {s < 3 && <div className={`w-12 h-1 ${step > s ? 'bg-pink-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {/* ステップ1: 基本情報 */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl p-6 shadow-xl border-2 border-pink-100 space-y-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <User className="w-6 h-6 mr-2 text-pink-500" />
              基本情報
            </h3>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">氏名（本名）*</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="山田 太郎"
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                data-testid="input-full-name"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">表示名（クリエイター名）*</label>
              <input
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                placeholder="@yamada_taro"
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                data-testid="input-display-name"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">メールアドレス*</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none bg-gray-50"
                disabled
                data-testid="input-email"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">電話番号*</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="090-1234-5678"
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                data-testid="input-phone"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">生年月日*</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                data-testid="input-dob"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (!formData.fullName || !formData.displayName || !formData.phone || !formData.dateOfBirth) {
                  alert('すべての必須項目を入力してください');
                  return;
                }
                setStep(2);
              }}
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg"
              data-testid="button-next-step-1"
            >
              次へ
            </motion.button>
          </motion.div>
        )}

        {/* ステップ2: 住所・クリエイタータイプ */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl p-6 shadow-xl border-2 border-pink-100 space-y-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <MapPin className="w-6 h-6 mr-2 text-pink-500" />
              住所情報
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">郵便番号</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  placeholder="123-4567"
                  className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                  data-testid="input-postal-code"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">都道府県</label>
                <input
                  type="text"
                  name="prefecture"
                  value={formData.prefecture}
                  onChange={handleInputChange}
                  placeholder="東京都"
                  className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                  data-testid="input-prefecture"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">市区町村</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="渋谷区"
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                data-testid="input-city"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">番地・建物名</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="渋谷1-2-3 ABCマンション101"
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                data-testid="input-address"
              />
            </div>

            <div className="border-t-2 border-pink-100 pt-4 mt-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4">クリエイタータイプ</h4>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer p-4 border-2 border-pink-200 rounded-xl hover:bg-pink-50">
                  <input
                    type="radio"
                    name="creatorType"
                    value="individual"
                    checked={formData.creatorType === 'individual'}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-pink-500"
                    data-testid="radio-individual"
                  />
                  <div>
                    <div className="font-bold text-gray-900">個人クリエイター</div>
                    <div className="text-sm text-gray-600">個人として活動する</div>
                  </div>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer p-4 border-2 border-pink-200 rounded-xl hover:bg-pink-50">
                  <input
                    type="radio"
                    name="creatorType"
                    value="business"
                    checked={formData.creatorType === 'business'}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-pink-500"
                    data-testid="radio-business"
                  />
                  <div>
                    <div className="font-bold text-gray-900">法人クリエイター</div>
                    <div className="text-sm text-gray-600">会社として活動する</div>
                  </div>
                </label>
              </div>

              {formData.creatorType === 'business' && (
                <div className="mt-4">
                  <label className="block text-sm font-bold text-gray-700 mb-2">法人名*</label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    placeholder="株式会社〇〇"
                    className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                    data-testid="input-business-name"
                  />
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold"
                data-testid="button-back-step-2"
              >
                戻る
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(3)}
                className="flex-1 bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 rounded-xl font-bold shadow-lg"
                data-testid="button-next-step-2"
              >
                次へ
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ステップ3: KYC書類アップロード */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl p-6 shadow-xl border-2 border-pink-100 space-y-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Shield className="w-6 h-6 mr-2 text-pink-500" />
              本人確認書類
            </h3>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">書類の種類</label>
              <select
                name="idType"
                value={formData.idType}
                onChange={handleInputChange}
                className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 focus:border-pink-500 focus:outline-none"
                data-testid="select-id-type"
              >
                <option value="drivers_license">運転免許証</option>
                <option value="passport">パスポート</option>
                <option value="residence_card">在留カード</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">身分証明書（表面）*</label>
              <div className="border-2 border-dashed border-pink-300 rounded-xl p-6 text-center hover:bg-pink-50 cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'idFrontImage')}
                  className="hidden"
                  id="id-front"
                  data-testid="input-id-front"
                />
                <label htmlFor="id-front" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-pink-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {formData.idFrontImage ? formData.idFrontImage.name : 'クリックしてアップロード'}
                  </p>
                </label>
              </div>
            </div>

            {formData.idType === 'drivers_license' && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">身分証明書（裏面）</label>
                <div className="border-2 border-dashed border-pink-300 rounded-xl p-6 text-center hover:bg-pink-50 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'idBackImage')}
                    className="hidden"
                    id="id-back"
                    data-testid="input-id-back"
                  />
                  <label htmlFor="id-back" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-pink-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {formData.idBackImage ? formData.idBackImage.name : 'クリックしてアップロード'}
                    </p>
                  </label>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">本人確認写真（セルフィー）*</label>
              <div className="border-2 border-dashed border-pink-300 rounded-xl p-6 text-center hover:bg-pink-50 cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'selfieImage')}
                  className="hidden"
                  id="selfie"
                  data-testid="input-selfie"
                />
                <label htmlFor="selfie" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-pink-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {formData.selfieImage ? formData.selfieImage.name : '身分証明書を持った自撮り写真'}
                  </p>
                </label>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeAge"
                  checked={formData.agreeAge}
                  onChange={handleInputChange}
                  className="mt-1 w-5 h-5 text-pink-500"
                  data-testid="checkbox-age"
                />
                <span className="text-sm text-gray-700">18歳以上であることを確認しました</span>
              </label>
              
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  className="mt-1 w-5 h-5 text-pink-500"
                  data-testid="checkbox-terms"
                />
                <span className="text-sm text-gray-700">利用規約に同意します</span>
              </label>
              
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreePrivacy"
                  checked={formData.agreePrivacy}
                  onChange={handleInputChange}
                  className="mt-1 w-5 h-5 text-pink-500"
                  data-testid="checkbox-privacy"
                />
                <span className="text-sm text-gray-700">プライバシーポリシーに同意します</span>
              </label>
            </div>

            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(2)}
                disabled={isSubmitting}
                className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold disabled:opacity-50"
                data-testid="button-back-step-3"
              >
                戻る
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 rounded-xl font-bold shadow-lg disabled:opacity-50"
                data-testid="button-submit"
              >
                {isSubmitting ? '送信中...' : '申請を送信'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>

      <BottomNavigationWithCreator active="account" />
    </div>
  );
};

export default CreatorRegistrationPage;
