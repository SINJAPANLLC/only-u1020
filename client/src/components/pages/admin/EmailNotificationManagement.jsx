import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Plus,
  Edit3,
  Trash2,
  Eye,
  RefreshCw,
  Clock,
  CheckCircle,
  Users,
  TrendingUp
} from 'lucide-react';
import {
  AdminPageContainer,
  AdminPageHeader,
  AdminStatsCard,
  AdminContentCard,
  AdminTableContainer,
  AdminEmptyState,
  AdminLoadingState
} from './AdminPageContainer';

const AnimatedNumber = ({ value, duration = 2 }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / (duration * 1000);
      
      if (progress < 1) {
        setDisplayValue(Math.floor(value * progress));
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}</span>;
};

export default function EmailNotificationManagement() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [stats, setStats] = useState({
    totalTemplates: 0,
    sentCampaigns: 0,
    scheduledCampaigns: 0,
    totalRecipients: 0
  });

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = () => {
    const mockTemplates = [
      {
        id: 1,
        name: 'ウェルカムメール',
        subject: 'OnlyUへようこそ！',
        type: 'welcome',
        status: 'active',
        usageCount: 1250,
        createdDate: '2024-01-15',
        lastUsed: '2024-01-20'
      },
      {
        id: 2,
        name: '支払い確認',
        subject: 'お支払いが完了しました',
        type: 'payment',
        status: 'active',
        usageCount: 890,
        createdDate: '2024-01-10',
        lastUsed: '2024-01-20'
      },
      {
        id: 3,
        name: 'アカウント停止通知',
        subject: 'アカウントが停止されました',
        type: 'account',
        status: 'active',
        usageCount: 45,
        createdDate: '2024-01-05',
        lastUsed: '2024-01-18'
      }
    ];

    setTemplates(mockTemplates);

    setStats({
      totalTemplates: mockTemplates.length,
      sentCampaigns: 12,
      scheduledCampaigns: 3,
      totalRecipients: 5000
    });

    setLoading(false);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      loadTemplates();
      setIsRefreshing(false);
    }, 1000);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'welcome': return 'text-green-600 bg-green-100';
      case 'payment': return 'text-blue-600 bg-blue-100';
      case 'account': return 'text-red-600 bg-red-100';
      case 'marketing': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'welcome': return 'ウェルカム';
      case 'payment': return '支払い';
      case 'account': return 'アカウント';
      case 'marketing': return 'マーケティング';
      default: return type;
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  if (loading) {
    return <AdminLoadingState message="メールテンプレートを読み込み中..." />;
  }

  return (
    <AdminPageContainer>
      <AdminPageHeader
        title="メール通知管理"
        description="メールテンプレートとキャンペーンを管理"
        icon={Mail}
        actions={
          <>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
              data-testid="button-refresh"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="font-medium">更新</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl text-white hover:from-pink-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
              data-testid="button-create-template"
            >
              <Plus className="w-4 h-4" />
              <span className="font-medium">テンプレート作成</span>
            </motion.button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStatsCard
          title="総テンプレート数"
          value={<AnimatedNumber value={stats.totalTemplates} />}
          icon={Mail}
          color="blue"
        />
        <AdminStatsCard
          title="送信済みキャンペーン"
          value={<AnimatedNumber value={stats.sentCampaigns} />}
          icon={CheckCircle}
          color="green"
        />
        <AdminStatsCard
          title="予定済み"
          value={<AnimatedNumber value={stats.scheduledCampaigns} />}
          icon={Clock}
          color="orange"
        />
        <AdminStatsCard
          title="総送信数"
          value={<AnimatedNumber value={stats.totalRecipients} />}
          icon={Users}
          color="pink"
        />
      </div>

      <AdminTableContainer>
        {templates.length > 0 ? (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  テンプレート名
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  件名
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  タイプ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  使用回数
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  作成日
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  最終使用日
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {templates.map((template, index) => (
                <motion.tr
                  key={template.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="hover:bg-pink-50 transition-colors"
                  data-testid={`row-template-${template.id}`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white ring-2 ring-pink-100">
                          <Mail className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-gray-900">
                          {template.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{template.subject}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getTypeColor(template.type)}`}>
                      {getTypeLabel(template.type)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                      {template.usageCount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(template.createdDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(template.lastUsed)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-blue-600 hover:text-blue-900"
                        data-testid={`button-view-${template.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-green-600 hover:text-green-900"
                        data-testid={`button-edit-${template.id}`}
                      >
                        <Edit3 className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-red-600 hover:text-red-900"
                        data-testid={`button-delete-${template.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        ) : (
          <AdminEmptyState
            icon={Mail}
            title="メールテンプレートがありません"
            description="新しいテンプレートを作成してください"
          />
        )}
      </AdminTableContainer>
    </AdminPageContainer>
  );
}
