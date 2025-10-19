import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Mail, 
  Send, 
  Filter, 
  Search, 
  Eye, 
  EyeOff, 
  Trash2, 
  Edit3, 
  Plus,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  MessageSquare
} from 'lucide-react';

const NotificationManagement = () => {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [notificationType, setNotificationType] = useState('allUsers');
  const [messageTitle, setMessageTitle] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [targetUserId, setTargetUserId] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    sent: 0,
    pending: 0,
    failed: 0
  });

  // 通知タイプ
  const notificationTypes = [
    { value: 'all', label: 'すべて', icon: Bell },
    { value: 'system', label: 'システム', icon: AlertTriangle },
    { value: 'payment', label: '支払い', icon: CheckCircle },
    { value: 'creator', label: 'クリエイター', icon: Users },
    { value: 'follow', label: 'フォロー', icon: Users },
    { value: 'message', label: 'メッセージ', icon: MessageSquare },
    { value: 'marketing', label: 'マーケティング', icon: Send }
  ];

  // 通知ステータス
  const notificationStatuses = [
    { value: 'all', label: 'すべて' },
    { value: 'sent', label: '送信済み' },
    { value: 'pending', label: '送信待ち' },
    { value: 'failed', label: '送信失敗' }
  ];

  // 通知データを読み込み
  useEffect(() => {
    loadNotifications();
  }, []);

  // フィルタリング
  useEffect(() => {
    let filtered = [...notifications];

    // 検索フィルタ
    if (searchTerm) {
      filtered = filtered.filter(notification =>
        notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notification.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // タイプフィルタ
    if (filterType !== 'all') {
      filtered = filtered.filter(notification => notification.type === filterType);
    }

    // ステータスフィルタ
    if (filterStatus !== 'all') {
      filtered = filtered.filter(notification => notification.status === filterStatus);
    }

    setFilteredNotifications(filtered);
  }, [notifications, searchTerm, filterType, filterStatus]);

  // 統計を更新
  useEffect(() => {
    const newStats = {
      total: notifications.length,
      sent: notifications.filter(n => n.status === 'sent').length,
      pending: notifications.filter(n => n.status === 'pending').length,
      failed: notifications.filter(n => n.status === 'failed').length
    };
    setStats(newStats);
  }, [notifications]);

  // 通知データを読み込み
  const loadNotifications = async () => {
    try {
      const response = await fetch('/api/notifications');
      const data = await response.json();
      const formattedData = data.map(n => ({
        ...n,
        createdAt: new Date(n.createdAt),
        sentAt: n.sentAt ? new Date(n.sentAt) : null
      }));
      setNotifications(formattedData);
    } catch (error) {
      console.error('通知の読み込みに失敗しました:', error);
      // フォールバック: 空配列
      setNotifications([]);
    }
  };

  // 通知を送信
  const sendNotification = async (notificationData) => {
    try {
      const response = await fetch('/api/notifications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(notificationData)
      });

      if (!response.ok) {
        throw new Error('通知の送信に失敗しました');
      }

      const newNotification = await response.json();
      
      // ローカル状態を更新
      setNotifications(prev => [{
        ...newNotification,
        createdAt: new Date(newNotification.createdAt),
        sentAt: new Date(newNotification.sentAt)
      }, ...prev]);
      
      alert('通知が正常に送信されました！');
    } catch (error) {
      console.error('通知送信エラー:', error);
      alert('通知の送信に失敗しました。');
    }
  };

  // 通知送信フォームの送信処理
  const handleSendNotification = async (e) => {
    e.preventDefault();
    
    if (!notificationType) {
      alert('通知タイプを選択してください。');
      return;
    }
    if (!messageTitle) {
      alert('タイトルを入力してください。');
      return;
    }
    if (!messageBody) {
      alert('本文を入力してください。');
      return;
    }
    if ((notificationType === 'specificUser' || notificationType === 'creator') && !targetUserId) {
      alert('対象ユーザーIDを入力してください。');
      return;
    }

    const notificationData = {
      type: notificationType,
      title: messageTitle,
      message: messageBody,
      target: notificationType === 'allUsers' ? 'all' : targetUserId,
      priority: 'high',
      category: 'admin'
    };

    await sendNotification(notificationData);
    
    // フォームをリセット
    setMessageTitle('');
    setMessageBody('');
    setTargetUserId('');
    setNotificationType('allUsers');
    setShowCreateModal(false);
  };

  // 通知を削除
  const deleteNotification = async (id) => {
    try {
      const response = await fetch(`/api/notifications/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('通知の削除に失敗しました');
      }

      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      console.error('通知削除エラー:', error);
      alert('通知の削除に失敗しました。');
    }
  };

  // 複数選択
  const toggleSelection = (id) => {
    setSelectedNotifications(prev =>
      prev.includes(id)
        ? prev.filter(selectedId => selectedId !== id)
        : [...prev, id]
    );
  };

  // 全選択
  const selectAll = () => {
    setSelectedNotifications(filteredNotifications.map(n => n.id));
  };

  // 選択解除
  const deselectAll = () => {
    setSelectedNotifications([]);
  };

  // 一括削除
  const deleteSelected = async () => {
    try {
      await Promise.all(
        selectedNotifications.map(id =>
          fetch(`/api/notifications/${id}`, { method: 'DELETE' })
        )
      );
      
      setNotifications(prev =>
        prev.filter(n => !selectedNotifications.includes(n.id))
      );
      setSelectedNotifications([]);
    } catch (error) {
      console.error('一括削除エラー:', error);
      alert('一部の通知の削除に失敗しました。');
    }
  };

  // 優先度の色を取得
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // ステータスの色を取得
  const getStatusColor = (status) => {
    switch (status) {
      case 'sent': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" data-testid="heading-notification-management">通知管理</h1>
          <p className="text-gray-600" data-testid="text-notification-subtitle">プッシュ通知とメール通知を管理します</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          data-testid="button-create-notification"
        >
          <Plus className="w-5 h-5" />
          <span>通知作成</span>
        </button>
      </div>

      {/* 統計カード */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Bell className="w-8 h-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">総通知数</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">送信済み</p>
              <p className="text-2xl font-bold text-gray-900">{stats.sent}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Clock className="w-8 h-8 text-yellow-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">送信待ち</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">送信失敗</p>
              <p className="text-2xl font-bold text-gray-900">{stats.failed}</p>
            </div>
          </div>
        </div>
      </div>

      {/* フィルターと検索 */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex flex-col md:flex-row gap-4">
          {/* 検索 */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="通知を検索..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                data-testid="input-search-notifications"
              />
            </div>
          </div>

          {/* タイプフィルター */}
          <div className="md:w-48">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              data-testid="select-filter-type"
            >
              {notificationTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* ステータスフィルター */}
          <div className="md:w-48">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              data-testid="select-filter-status"
            >
              {notificationStatuses.map(status => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 通知一覧 */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900" data-testid="heading-notification-list">通知一覧</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={selectAll}
                className="text-sm text-pink-600 hover:text-pink-700"
                data-testid="button-select-all"
              >
                全選択
              </button>
              <span className="text-gray-300">|</span>
              <button
                onClick={deselectAll}
                className="text-sm text-gray-600 hover:text-gray-700"
                data-testid="button-deselect-all"
              >
                選択解除
              </button>
              {selectedNotifications.length > 0 && (
                <>
                  <span className="text-gray-300">|</span>
                  <button
                    onClick={deleteSelected}
                    className="text-sm text-red-600 hover:text-red-700 flex items-center space-x-1"
                    data-testid="button-delete-selected"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>削除 ({selectedNotifications.length})</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredNotifications.map(notification => (
            <div key={notification.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start space-x-4">
                <input
                  type="checkbox"
                  checked={selectedNotifications.includes(notification.id)}
                  onChange={() => toggleSelection(notification.id)}
                  className="mt-1 h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                  data-testid={`checkbox-notification-${notification.id}`}
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-medium text-gray-900">
                        {notification.title}
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(notification.priority)}`}>
                        {notification.priority}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(notification.status)}`}>
                        {notification.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        data-testid={`button-view-${notification.id}`}
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button 
                        className="text-gray-400 hover:text-gray-600"
                        data-testid={`button-edit-${notification.id}`}
                      >
                        <Edit3 className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => deleteNotification(notification.id)}
                        className="text-red-400 hover:text-red-600"
                        data-testid={`button-delete-${notification.id}`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="mt-2 text-gray-600">{notification.message}</p>
                  
                  <div className="mt-3 flex items-center space-x-6 text-sm text-gray-500">
                    <span>受信者: {notification.recipients.toLocaleString()}</span>
                    <span>既読: {notification.readCount.toLocaleString()}</span>
                    <span>作成: {notification.createdAt.toLocaleDateString()}</span>
                    {notification.sentAt && (
                      <span>送信: {notification.sentAt.toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 通知作成モーダル（簡易版） */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4" data-testid="text-modal-title">通知作成</h3>
            <form onSubmit={handleSendNotification} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  送信先
                </label>
                <select
                  value={notificationType}
                  onChange={(e) => setNotificationType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  data-testid="select-notification-type"
                >
                  <option value="allUsers">全ユーザー</option>
                  <option value="specificUser">特定ユーザー</option>
                  <option value="creator">クリエイター</option>
                </select>
              </div>
              {(notificationType === 'specificUser' || notificationType === 'creator') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ユーザーID
                  </label>
                  <input
                    type="text"
                    value={targetUserId}
                    onChange={(e) => setTargetUserId(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="ユーザーIDを入力"
                    data-testid="input-target-user"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  タイトル
                </label>
                <input
                  type="text"
                  value={messageTitle}
                  onChange={(e) => setMessageTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="通知タイトルを入力"
                  required
                  data-testid="input-notification-title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  メッセージ
                </label>
                <textarea
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  rows="3"
                  placeholder="通知メッセージを入力"
                  required
                  data-testid="textarea-notification-message"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  data-testid="button-cancel"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
                  data-testid="button-send-notification"
                >
                  送信
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationManagement;
