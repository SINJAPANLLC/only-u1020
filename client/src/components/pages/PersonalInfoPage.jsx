import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  User, 
  Edit3,
  Save,
  X,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Shield,
  Sparkles,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';

const PersonalInfoPage = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  
  const [personalInfo, setPersonalInfo] = useState({
    name: '田中 太郎',
    nameKana: 'タナカ タロウ',
    birthDate: '1990-05-15',
    gender: 'male',
    email: 'tanaka@example.com',
    phone: '090-1234-5678',
    address: {
      postalCode: '100-0001',
      prefecture: '東京都',
      city: '千代田区',
      address1: '千代田1-1-1',
      address2: 'マンション101'
    },
    emergencyContact: {
      name: '田中 花子',
      relationship: '配偶者',
      phone: '090-9876-5432'
    }
  });

  const [formData, setFormData] = useState(personalInfo);

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSave = () => {
    setPersonalInfo(formData);
    setIsEditing(false);
    console.log('Personal info saved:', formData);
    alert('個人情報を保存しました');
  };

  const handleCancel = () => {
    setFormData(personalInfo);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 pb-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="sticky top-0 bg-gradient-to-r from-pink-500 to-pink-600 border-b border-pink-300 p-6 flex items-center justify-between z-10 shadow-lg">
        <div className="flex items-center">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => navigate(-1)} className="text-white mr-4 p-2 hover:bg-white/20 rounded-full" data-testid="button-back">
            <ArrowLeft size={24} />
          </motion.button>
          <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
            <User className="w-7 h-7 text-white mr-3" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white">個人情報</h1>
        </div>
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsEditing(!isEditing)} className="text-white p-2 hover:bg-white/20 rounded-full" data-testid="button-edit-toggle">
          {isEditing ? <X size={24} /> : <Edit3 size={24} />}
        </motion.button>
      </motion.div>

      <div className="p-6 space-y-6">
        {/* 基本情報 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border-2 border-pink-100 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold mb-6 flex items-center bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
            <User className="w-6 h-6 mr-3 text-pink-500" />
            基本情報
          </h2>
          
          <div className="space-y-5">
            {[
              { label: '氏名', field: 'name', type: 'text', icon: User },
              { label: 'フリガナ', field: 'nameKana', type: 'text', icon: User },
              { label: '生年月日', field: 'birthDate', type: 'date', icon: Calendar }
            ].map((item, index) => (
              <motion.div key={item.field} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                <label className="block text-sm font-bold text-gray-700 mb-2">{item.label}</label>
                {isEditing ? (
                  <input type={item.type} value={formData[item.field]} onChange={(e) => handleInputChange(item.field, e.target.value)} className="w-full px-5 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent font-semibold shadow-sm" data-testid={`input-${item.field}`} />
                ) : (
                  <p className="px-5 py-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl flex items-center font-semibold border border-pink-100">
                    <item.icon className="w-4 h-4 mr-2 text-pink-500" />
                    {personalInfo[item.field]}
                  </p>
                )}
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
              <label className="block text-sm font-bold text-gray-700 mb-2">性別</label>
              {isEditing ? (
                <select value={formData.gender} onChange={(e) => handleInputChange('gender', e.target.value)} className="w-full px-5 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent font-semibold shadow-sm" data-testid="select-gender">
                  <option value="male">男性</option>
                  <option value="female">女性</option>
                  <option value="other">その他</option>
                  <option value="prefer_not_to_say">回答しない</option>
                </select>
              ) : (
                <p className="px-5 py-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl font-semibold border border-pink-100">
                  {personalInfo.gender === 'male' ? '男性' : personalInfo.gender === 'female' ? '女性' : personalInfo.gender === 'other' ? 'その他' : '回答しない'}
                </p>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* 連絡先情報 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border-2 border-pink-100 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold mb-6 flex items-center bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
            <Mail className="w-6 h-6 mr-3 text-pink-500" />
            連絡先情報
          </h2>
          
          <div className="space-y-5">
            {[
              { label: 'メールアドレス', field: 'email', type: 'email', icon: Mail },
              { label: '電話番号', field: 'phone', type: 'tel', icon: Phone }
            ].map((item, index) => (
              <motion.div key={item.field} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + index * 0.05 }}>
                <label className="block text-sm font-bold text-gray-700 mb-2">{item.label}</label>
                {isEditing ? (
                  <input type={item.type} value={formData[item.field]} onChange={(e) => handleInputChange(item.field, e.target.value)} className="w-full px-5 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent font-semibold shadow-sm" data-testid={`input-${item.field}`} />
                ) : (
                  <p className="px-5 py-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl flex items-center font-semibold border border-pink-100">
                    <item.icon className="w-4 h-4 mr-2 text-pink-500" />
                    {personalInfo[item.field]}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 住所情報 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border-2 border-pink-100 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold mb-6 flex items-center bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
            <MapPin className="w-6 h-6 mr-3 text-pink-500" />
            住所情報
          </h2>
          
          <div className="space-y-5">
            {[
              { label: '郵便番号', field: 'address.postalCode', displayField: 'postalCode' },
              { label: '都道府県', field: 'address.prefecture', displayField: 'prefecture' },
              { label: '市区町村', field: 'address.city', displayField: 'city' },
              { label: '住所1', field: 'address.address1', displayField: 'address1' },
              { label: '住所2', field: 'address.address2', displayField: 'address2' }
            ].map((item, index) => (
              <motion.div key={item.field} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + index * 0.05 }}>
                <label className="block text-sm font-bold text-gray-700 mb-2">{item.label}</label>
                {isEditing ? (
                  <input type="text" value={formData.address[item.displayField]} onChange={(e) => handleInputChange(item.field, e.target.value)} className="w-full px-5 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent font-semibold shadow-sm" data-testid={`input-${item.displayField}`} />
                ) : (
                  <p className="px-5 py-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl font-semibold border border-pink-100">
                    {personalInfo.address[item.displayField]}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 緊急連絡先 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white border-2 border-pink-100 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold mb-6 flex items-center bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
            <Shield className="w-6 h-6 mr-3 text-pink-500" />
            緊急連絡先
          </h2>
          
          <div className="space-y-5">
            {[
              { label: '名前', field: 'emergencyContact.name', displayField: 'name' },
              { label: '続柄', field: 'emergencyContact.relationship', displayField: 'relationship' },
              { label: '電話番号', field: 'emergencyContact.phone', displayField: 'phone' }
            ].map((item, index) => (
              <motion.div key={item.field} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * 0.05 }}>
                <label className="block text-sm font-bold text-gray-700 mb-2">{item.label}</label>
                {isEditing ? (
                  <input type="text" value={formData.emergencyContact[item.displayField]} onChange={(e) => handleInputChange(item.field, e.target.value)} className="w-full px-5 py-3 border-2 border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent font-semibold shadow-sm" data-testid={`input-emergency-${item.displayField}`} />
                ) : (
                  <p className="px-5 py-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl font-semibold border border-pink-100">
                    {personalInfo.emergencyContact[item.displayField]}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 保存/キャンセルボタン */}
        {isEditing && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex space-x-4">
            <motion.button onClick={handleSave} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 bg-gradient-to-r from-pink-500 to-pink-600 text-white py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all flex items-center justify-center space-x-3 shadow-lg" data-testid="button-save">
              <Save className="w-6 h-6" />
              <span>保存する</span>
            </motion.button>
            <motion.button onClick={handleCancel} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 bg-gray-200 text-gray-700 py-5 rounded-2xl font-bold text-lg hover:bg-gray-300 transition-all flex items-center justify-center space-x-3" data-testid="button-cancel">
              <X className="w-6 h-6" />
              <span>キャンセル</span>
            </motion.button>
          </motion.div>
        )}

        {/* ヘルプ情報 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-pink-100 to-purple-100 border-2 border-pink-200 rounded-2xl p-6 relative overflow-hidden">
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-10 -right-10 w-32 h-32 bg-white/30 rounded-full blur-2xl" />
          <div className="flex items-start space-x-4 relative z-10">
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <Sparkles className="w-6 h-6 text-pink-600 mt-1" />
            </motion.div>
            <div>
              <h4 className="font-bold text-pink-900 mb-2 text-lg">個人情報について</h4>
              <ul className="text-base text-pink-800 space-y-2">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" />情報は安全に暗号化されて保管されます</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" />緊急時のみ緊急連絡先に連絡します</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2" />個人情報は第三者に提供されません</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <BottomNavigationWithCreator active="account" />
    </div>
  );
};

export default PersonalInfoPage;
