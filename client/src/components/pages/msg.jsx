import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Send, ArrowLeft, MoreVertical, Plus, X, Users, ChevronRight, Sparkles } from 'lucide-react';
import BottomNavigationWithCreator from '../BottomNavigationWithCreator';
import { useAuth } from '../../context/AuthContext';
import { useUnreadMessages } from '../../context/UnreadMessagesContext';
import { rtdb, db } from '../../firebase';
import { ref, push, onValue, off, serverTimestamp, set } from 'firebase/database';
import { collection, getDocs, query, doc, setDoc } from 'firebase/firestore';
import testFirebaseConnection from '../../testFirebase';
import testMessagingPermissions from '../../testMessaging';
import { useTranslation } from 'react-i18next';

const MessagesUI = () => {
  const { t } = useTranslation();
  const { currentUser } = useAuth();
  const { markChatAsRead, lastReadTimes } = useUnreadMessages();
  const [conversations, setConversations] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showUserSelect, setShowUserSelect] = useState(false);
  const [availableUsers, setAvailableUsers] = useState([]);
  const messagesEndRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Debug current user status
  useEffect(() => {
    console.log('=== MESSAGE COMPONENT DEBUG ===');
    console.log('Current User:', currentUser);
    console.log('User UID:', currentUser?.uid);
    console.log('User Email:', currentUser?.email);
    console.log('User Display Name:', currentUser?.displayName);
    console.log('================================');
  }, [currentUser]);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Create sample users for testing
  const createSampleUsers = async () => {
    if (!currentUser) return;

    try {
      const sampleUsers = [
        {
          id: 'user_001',
          displayName: 'Sarah Johnson',
          email: 'sarah@example.com',
          photoURL: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
          isOnline: true,
          lastSeen: new Date().toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          id: 'user_002',
          displayName: 'Mike Chen',
          email: 'mike@example.com',
          photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          isOnline: false,
          lastSeen: new Date(Date.now() - 3600000).toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          id: 'user_003',
          displayName: 'Emma Wilson',
          email: 'emma@example.com',
          photoURL: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
          isOnline: true,
          lastSeen: new Date().toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          id: 'user_004',
          displayName: 'Alex Rodriguez',
          email: 'alex@example.com',
          photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          isOnline: false,
          lastSeen: new Date(Date.now() - 7200000).toISOString(),
          createdAt: new Date().toISOString()
        }
      ];

      for (const user of sampleUsers) {
        await setDoc(doc(db, 'users', user.id), user);
      }

      console.log('Sample users created successfully!');
      await loadAvailableUsers();
      
    } catch (error) {
      console.error('Error creating sample users:', error);
    }
  };

  const loadAvailableUsers = useCallback(async () => {
    if (!currentUser) {
      console.log('No current user, cannot load available users');
      return;
    }

    console.log('Loading available users for current user:', currentUser.uid);
    
    try {
      const demoUser = {
        id: 'demo_user_123',
        name: 'Demo Creator',
        email: 'demo@fanshub.com',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&crop=face'
      };

      const userMap = new Map();
      userMap.set(demoUser.id, demoUser);
      console.log('Added demo user');

      try {
        const usersRef = collection(db, 'users');
        const usersSnapshot = await getDocs(query(usersRef));
        
        usersSnapshot.forEach((doc) => {
          const userData = doc.data();
          if (userData.id !== currentUser.uid) {
            userMap.set(doc.id, {
              id: doc.id,
              name: userData.displayName || userData.email,
              email: userData.email,
              avatar: userData.photoURL || 'https://via.placeholder.com/150'
            });
          }
        });
        
        console.log('Loaded users from Firestore:', userMap.size);
      } catch (firestoreError) {
        console.log('Could not load from Firestore, using demo user only');
      }

      setAvailableUsers(Array.from(userMap.values()));
      
    } catch (error) {
      console.error('Error loading users:', error);
      setAvailableUsers([]);
    }
  }, [currentUser]);

  useEffect(() => {
    testFirebaseConnection();
    testMessagingPermissions();
  }, []);

  useEffect(() => {
    if (!currentUser) return;

    const conversationsRef = ref(rtdb, `userConversations/${currentUser.uid}`);
    
    const unsubscribe = onValue(conversationsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const convArray = Object.entries(data).map(([id, conv]) => ({
          id,
          ...conv
        }));
        convArray.sort((a, b) => (b.lastMessageTime || 0) - (a.lastMessageTime || 0));
        setConversations(convArray);
      } else {
        setConversations([]);
      }
    });

    return () => off(conversationsRef);
  }, [currentUser]);

  useEffect(() => {
    if (!activeChat || !currentUser) return;

    const chatId = activeChat.id;
    const messagesRef = ref(rtdb, `messages/${chatId}`);
    
    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const messagesArray = Object.entries(data).map(([id, msg]) => ({
          id,
          ...msg
        }));
        messagesArray.sort((a, b) => a.timestamp - b.timestamp);
        setMessages(messagesArray);
      } else {
        setMessages([]);
      }
    });

    return () => off(messagesRef);
  }, [activeChat, currentUser]);

  const hasUnreadMessages = (conversation) => {
    if (!currentUser || !conversation) return false;
    const lastRead = lastReadTimes[conversation.id];
    return !lastRead || (conversation.lastMessageTime && conversation.lastMessageTime > lastRead);
  };

  const handleChatSelect = (conversation) => {
    setActiveChat(conversation);
    if (currentUser) {
      markChatAsRead(conversation.id);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeChat || !currentUser) return;

    setIsLoading(true);
    
    try {
      const chatId = activeChat.id;
      const messagesRef = ref(rtdb, `messages/${chatId}`);
      const newMessageRef = push(messagesRef);

      const messageData = {
        text: newMessage,
        senderId: currentUser.uid,
        senderName: currentUser.displayName || currentUser.email || 'Anonymous',
        timestamp: Date.now()
      };

      await set(newMessageRef, messageData);

      const conversationUpdates = {};
      conversationUpdates[`userConversations/${currentUser.uid}/${chatId}/lastMessage`] = newMessage;
      conversationUpdates[`userConversations/${currentUser.uid}/${chatId}/lastMessageTime`] = Date.now();
      conversationUpdates[`userConversations/${activeChat.userId}/${chatId}/lastMessage`] = newMessage;
      conversationUpdates[`userConversations/${activeChat.userId}/${chatId}/lastMessageTime`] = Date.now();

      await set(ref(rtdb), conversationUpdates);

      setNewMessage('');
      
    } catch (error) {
      console.error('Error sending message:', error);
      alert(t('messages.sendError'));
    } finally {
      setIsLoading(false);
    }
  };

  const createNewChat = async (user) => {
    if (!currentUser) return;

    try {
      const chatId = [currentUser.uid, user.id].sort().join('_');

      const conversationData = {
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        lastMessage: '',
        lastMessageTime: Date.now()
      };

      const updates = {};
      updates[`userConversations/${currentUser.uid}/${chatId}`] = conversationData;
      updates[`userConversations/${user.id}/${chatId}`] = {
        userId: currentUser.uid,
        userName: currentUser.displayName || currentUser.email || 'Anonymous',
        userAvatar: currentUser.photoURL || 'https://via.placeholder.com/150',
        lastMessage: '',
        lastMessageTime: Date.now()
      };

      await set(ref(rtdb), updates);

      setActiveChat({
        id: chatId,
        ...conversationData
      });

      markChatAsRead(chatId);
      
      setShowUserSelect(false);
      
    } catch (error) {
      console.error('Error creating chat:', error);
      alert(t('messages.chatCreationError'));
    }
  };

  const handleDemoChat = () => {
    const demoUser = {
      id: 'demo_user_123',
      name: 'Demo Creator',
      email: 'demo@fanshub.com',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=150&h=150&fit=crop&crop=face'
    };
    createNewChat(demoUser);
  };

  const handleNewChatClick = () => {
    loadAvailableUsers();
    setShowUserSelect(true);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <motion.div
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mb-6 inline-block"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
              <Users className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent mb-3">
            {t('messages.pleaseLogin')}
          </h2>
          <p className="text-pink-700">{t('messages.loginRequired')}</p>
        </motion.div>
      </div>
    );
  }

  const filteredConversations = conversations.filter(conv =>
    conv.userName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 flex flex-col pb-20">
      <div className="flex flex-1 relative">
        {/* Left Sidebar - Conversations List */}
        <div className={`${activeChat ? 'hidden lg:block' : 'block'} w-full lg:w-96 bg-white/80 backdrop-blur-sm border-r border-pink-100 shadow-sm`}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 border-b border-pink-100 bg-gradient-to-r from-pink-50 to-pink-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-10 h-10 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg"
                >
                  <Sparkles className="w-5 h-5 text-white" />
                </motion.div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
                  {t('messages.title')}
                </h1>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNewChatClick}
                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
                data-testid="button-new-chat"
              >
                <Plus className="w-4 h-4" />
                <span>{t('messages.newChat')}</span>
              </motion.button>
            </div>
            
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('messages.searchPlaceholder')}
                className="w-full pl-12 pr-4 py-3 bg-white border-2 border-pink-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 shadow-sm"
                data-testid="input-search"
              />
            </motion.div>
          </motion.div>

          {/* Filter Options */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="p-4 border-b border-pink-100 bg-white/50"
          >
            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full shadow-md"
                data-testid="button-filter-all"
              >
                <span>{t('messages.all')}</span>
                <span className="bg-white/30 px-2 py-0.5 rounded-full text-xs">
                  {conversations.length}
                </span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium bg-white text-gray-700 rounded-full hover:bg-pink-50 transition-colors shadow-sm"
                data-testid="button-filter-unread"
              >
                <span>{t('messages.unread')}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence>
              {filteredConversations.length > 0 ? (
                filteredConversations.map((conversation, index) => {
                  const isUnread = hasUnreadMessages(conversation);
                  return (
                    <motion.div
                      key={conversation.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      onClick={() => handleChatSelect(conversation)}
                      className={`p-4 border-b border-pink-100 cursor-pointer transition-all duration-300 ${
                        activeChat?.id === conversation.id 
                          ? 'bg-gradient-to-r from-pink-100 to-pink-200 border-l-4 border-l-pink-500' 
                          : 'hover:bg-pink-50/50'
                      }`}
                      data-testid={`conversation-item-${conversation.id}`}
                    >
                      <div className="flex items-center space-x-3">
                        <motion.div
                          animate={isUnread ? { 
                            y: [0, -3, 0],
                          } : {}}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="relative"
                        >
                          <div className="relative">
                            <img
                              src={conversation.userAvatar}
                              alt={conversation.userName}
                              className="w-14 h-14 rounded-full object-cover border-2 border-pink-200 shadow-md"
                            />
                            <div className="absolute bottom-0 right-0 w-4 h-4 bg-gradient-to-br from-pink-400 to-pink-500 border-2 border-white rounded-full shadow-sm"></div>
                          </div>
                          {isUnread && (
                            <motion.div
                              animate={{ 
                                scale: [1, 1.2, 1],
                              }}
                              transition={{ 
                                duration: 1.5,
                                repeat: Infinity,
                              }}
                              className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-pink-500 to-pink-600 border-2 border-white rounded-full shadow-lg flex items-center justify-center"
                            >
                              <span className="text-white text-xs font-bold">•</span>
                            </motion.div>
                          )}
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className={`font-semibold truncate ${
                              isUnread ? 'text-gray-900' : 'text-gray-700'
                            }`}>
                              {conversation.userName}
                            </h3>
                            <span className="text-xs text-pink-500 font-medium">
                              {formatTime(conversation.lastMessageTime)}
                            </span>
                          </div>
                          <p className={`text-sm truncate ${
                            isUnread ? 'text-gray-700 font-medium' : 'text-gray-500'
                          }`}>
                            {conversation.lastMessage || t('messages.startChatting')}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-8 text-center"
                >
                  <div className="text-gray-400 mb-3">
                    <Users className="w-12 h-12 mx-auto" />
                  </div>
                  <p className="text-gray-500">{t('messages.noConversations')}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNewChatClick}
                    className="mt-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg"
                    data-testid="button-start-chatting"
                  >
                    {t('messages.startChatting')}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side - Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {activeChat ? (
            <>
              {/* Chat Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-pink-50 to-pink-100 border-b border-pink-100 p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setActiveChat(null)}
                      className="lg:hidden p-2 hover:bg-pink-100 rounded-full transition-colors"
                      data-testid="button-back"
                    >
                      <ArrowLeft className="w-5 h-5 text-pink-600" />
                    </motion.button>
                    <motion.div
                      animate={{ 
                        y: [0, -3, 0],
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="relative"
                    >
                      <img
                        src={activeChat.userAvatar}
                        alt={activeChat.userName}
                        className="w-12 h-12 rounded-full object-cover border-2 border-pink-300 shadow-md"
                      />
                      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-gradient-to-br from-pink-400 to-pink-500 border-2 border-white rounded-full"></div>
                    </motion.div>
                    <div>
                      <h2 className="font-bold text-gray-900">{activeChat.userName}</h2>
                      <p className="text-xs text-pink-500 font-medium">● オンライン</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 hover:bg-pink-100 rounded-full transition-colors"
                    data-testid="button-more"
                  >
                    <MoreVertical className="w-5 h-5 text-pink-600" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-br from-pink-50/30 via-white to-pink-100/30">
                <AnimatePresence>
                  {messages.map((message, index) => {
                    const isOwn = message.senderId === currentUser.uid;
                    const showDate = index === 0 || 
                      formatDate(message.timestamp) !== formatDate(messages[index - 1]?.timestamp);

                    return (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {showDate && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center my-6"
                          >
                            <span className="bg-white px-4 py-1.5 rounded-full text-xs text-gray-500 shadow-sm border border-pink-100">
                              {formatDate(message.timestamp)}
                            </span>
                          </motion.div>
                        )}
                        <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            className={`max-w-xs lg:max-w-md px-5 py-3 rounded-2xl shadow-md ${
                              isOwn 
                                ? 'bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-br-sm' 
                                : 'bg-white text-gray-900 border border-pink-100 rounded-bl-sm'
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{message.text}</p>
                            <p className={`text-xs mt-1.5 ${
                              isOwn ? 'text-pink-100' : 'text-gray-400'
                            }`}>
                              {formatTime(message.timestamp)}
                            </p>
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border-t border-pink-100 p-4 sticky bottom-20 shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={t('messages.typeMessagePlaceholder')}
                    className="flex-1 px-6 py-4 border-2 border-pink-100 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 shadow-sm"
                    disabled={isLoading}
                    data-testid="input-message"
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={sendMessage}
                    disabled={!newMessage.trim() || isLoading}
                    className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    data-testid="button-send"
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <Send className="w-6 h-6" />
                    )}
                  </motion.button>
                </div>
                <div className="text-xs text-gray-500 mt-2 text-center">
                  Enterキーで送信 • {activeChat.userName}とチャット中
                </div>
              </motion.div>
            </>
          ) : (
            // Empty State
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center px-4 py-8"
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="mb-8"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-pink-600 rounded-3xl shadow-2xl flex items-center justify-center relative overflow-hidden">
                  <motion.div 
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                  />
                  <Sparkles className="w-12 h-12 text-white relative z-10" />
                </div>
              </motion.div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent mb-4">
                {t('messages.readyToStart')}
              </h2>
              <p className="text-pink-700 text-center max-w-sm mb-8 leading-relaxed">
                {t('messages.chooseConversation')}
              </p>
              
              {/* Quick Action Button */}
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDemoChat}
                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl flex items-center space-x-3 transition-all duration-300"
                data-testid="button-demo-chat"
              >
                <Send className="w-5 h-5" />
                <span>{t('messages.tryDemoChat')}</span>
              </motion.button>
              
              {/* Instruction */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl max-w-sm border border-pink-100 shadow-lg"
              >
                <p className="text-sm text-pink-800 text-center leading-relaxed">
                  💡 <strong dangerouslySetInnerHTML={{ __html: t('messages.tip') }}></strong>
                </p>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      {/* User Selection Modal */}
      <AnimatePresence>
        {showUserSelect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowUserSelect(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
            >
              <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{t('messages.selectUser')}</h3>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowUserSelect(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                    data-testid="button-close-modal"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
              <div className="p-6 max-h-96 overflow-y-auto">
                {availableUsers.length > 0 ? (
                  <div className="space-y-3">
                    {availableUsers.map((user, index) => (
                      <motion.div
                        key={user.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                        onClick={() => createNewChat(user)}
                        className="flex items-center space-x-3 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-pink-50 hover:to-pink-100 cursor-pointer transition-all duration-300 border border-pink-100"
                        data-testid={`user-select-${user.id}`}
                      >
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-pink-200 shadow-md"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{user.name}</h4>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-pink-400" />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 mb-4">{t('messages.noUsers')}</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={createSampleUsers}
                      className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg"
                      data-testid="button-create-sample-users"
                    >
                      {t('messages.createSampleUsers')}
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNavigationWithCreator active="messages" />
    </div>
  );
};

export default MessagesUI;
