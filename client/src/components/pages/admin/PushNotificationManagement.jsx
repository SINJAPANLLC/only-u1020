import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Send,
  Plus,
  Trash2,
  Eye,
  RefreshCw,
  Clock,
  Users,
  TrendingUp,
  Smartphone,
  CheckCircle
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

export default function PushNotificationManagement() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [stats, setStats] = useState({
    total: 0,
    sent: 0,
    scheduled: 0,
    totalRecipients: 0
  });

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    const mockNotifications = [
      {
        id: 1,
        title: '新機能リリース！',
        body: 'OnlyUに新しい機能が追加されました',
        type: 'feature',
        status: 'sent',
        priority: 'high',
        recipients: 5000,
        delivered: 4850,
        opened: 3200,
        sentDate: '2024-01-25',
        platform: 'all'
      },
      {
        id: 2,
        title: 'クリエイター向けお知らせ',
        body: '収益化機能のアップデートがあります',
        type: 'creator',
        status: 'scheduled',
        priority: 'normal',
        recipients: 0,
        delivered: 0,
        opened: 0,
        scheduledDate: '2024-02-01',
        platform: 'mobile'
      },
      {
        id: 3,
        title: 'メンテナンス通知',
        body: 'システムメンテナンスのお知らせ',
        type: 'maintenance',
        status: 'draft',
        priority: 'high',
        recipients: 0,
        delivered: 0,
        opened: 0,
        platform: 'all'
      },
      {
        id: 4,
        title: '限定コンテンツ公開！',
        body: '人気クリエイターの限定コンテンツ',
        type: 'content',
        status: 'sent',
        priority: 'normal',
        recipients: 2500,
        delivered: 2400,
        opened: 1800,
        sentDate: '2024-01-20',
        platform: 'mobile'
      }
    ];

    setNotifications(mockNotifications);

    setStats({
      total: mockNotifications.length,
      sent: mockNotifications.filter(n => n.status === 'sent').length,
      scheduled: mockNotifications.filter(n => n.status === 'scheduled').length,
      totalRecipients: mockNotifications.reduce((sum, n) => sum + n.recipients, 0)
    });

    setLoading(false);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      loadNotifications();
      setIsRefreshing(false);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent': return 'text-green-600 bg-green-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'sent': return '送信済み';
      case 'scheduled': return '予定済み';
      case 'draft': return '下書き';
      case 'failed': return '失敗';
      default: return status;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'feature': return 'text-blue-600 bg-blue-100';
      case 'creator': return 'text-purple-600 bg-purple-100';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100';
      case 'content': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const calculateOpenRate = (opened, delivered) => {
    if (delivered === 0) return 0;
    return ((opened / delivered) * 100).toFixed(1);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  if (loading) {
    return <AdminLoadingState message="プッシュ通知データを読み込み中..." />;
  }

  return (
    <AdminPageContainer>
      <AdminPageHeader
        title="プッシュ通知管理"
        description="モバイルアプリのプッシュ通知を管理"
        icon={Bell}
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
              data-testid="button-create-notification"
            >
              <Plus className="w-4 h-4" />
              <span className="font-medium">通知作成</span>
            </motion.button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStatsCard
          title="総通知数"
          value={<AnimatedNumber value={stats.total} />}
          icon={Bell}
          color="blue"
        />
        <AdminStatsCard
          title="送信済み"
          value={<AnimatedNumber value={stats.sent} />}
          icon={CheckCircle}
          color="green"
        />
        <AdminStatsCard
          title="予定済み"
          value={<AnimatedNumber value={stats.scheduled} />}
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
        {notifications.length > 0 ? (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  通知
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  タイプ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ステータス
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  送信数
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  開封率
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  日時
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {notifications.map((notification, index) => (
                <motion.tr
                  key={notification.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="hover:bg-pink-50 transition-colors"
                  data-testid={`row-notification-${notification.id}`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white ring-2 ring-pink-100">
                          <Bell className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-gray-900">
                          {notification.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          {notification.body}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getTypeColor(notification.type)}`}>
                      {notification.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(notification.status)}`}>
                      {getStatusLabel(notification.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Smartphone className="w-4 h-4 mr-2 text-gray-400" />
                      {notification.recipients.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      {notification.status === 'sent' ? (
                        <>
                          <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                          {calculateOpenRate(notification.opened, notification.delivered)}%
                        </>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {notification.sentDate ? formatDate(notification.sentDate) : 
                     notification.scheduledDate ? formatDate(notification.scheduledDate) : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-blue-600 hover:text-blue-900"
                        data-testid={`button-view-${notification.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      {notification.status === 'draft' && (
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="text-green-600 hover:text-green-900"
                          data-testid={`button-send-${notification.id}`}
                        >
                          <Send className="w-4 h-4" />
                        </motion.button>
                      )}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-red-600 hover:text-red-900"
                        data-testid={`button-delete-${notification.id}`}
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
            icon={Bell}
            title="プッシュ通知がありません"
            description="新しい通知を作成してください"
          />
        )}
      </AdminTableContainer>
    </AdminPageContainer>
  );
}
