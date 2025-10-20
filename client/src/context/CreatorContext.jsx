import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

const CreatorContext = createContext();

export const useCreator = () => {
  const context = useContext(CreatorContext);
  if (!context) {
    throw new Error('useCreator must be used within a CreatorProvider');
  }
  return context;
};

export const CreatorProvider = ({ children }) => {
  const [isCreator, setIsCreator] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [creatorStatus, setCreatorStatus] = useState('none'); // none, pending, approved, rejected
  const [creatorData, setCreatorData] = useState(null);
  const [userId, setUserId] = useState(null);

  // Firebaseの認証状態を監視してユーザーIDを取得
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId(null);
        setCreatorStatus('none');
        setIsCreator(false);
        setIsApproved(false);
        setCreatorData(null);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // クリエイター状態を初期化（Firestoreからリアルタイム取得）
  useEffect(() => {
    if (!userId) return;

    const userDocRef = doc(db, 'users', userId);
    
    const unsubscribe = onSnapshot(userDocRef, (docSnapshot) => {
      if (docSnapshot.exists()) {
        const userData = docSnapshot.data();
        const status = userData.creatorStatus || 'none';
        
        setCreatorStatus(status);
        setIsCreator(status === 'approved');
        setIsApproved(status === 'approved');
        setCreatorData(userData.creatorData || null);
      } else {
        setCreatorStatus('none');
        setIsCreator(false);
        setIsApproved(false);
        setCreatorData(null);
      }
    });

    return () => unsubscribe();
  }, [userId]);

  // クリエイター登録申請
  const applyForCreator = async (data) => {
    try {
      setCreatorStatus('pending');
      setCreatorData(data);
      localStorage.setItem('creatorStatus', 'pending');
      localStorage.setItem('creatorData', JSON.stringify(data));
      
      // 実際のアプリでは、APIに申請を送信
      console.log('Creator application submitted:', data);
      
      return { success: true };
    } catch (error) {
      console.error('Failed to apply for creator:', error);
      return { success: false, error: error.message };
    }
  };

  // クリエイター承認（管理者用）
  const approveCreator = async (userId) => {
    try {
      setCreatorStatus('approved');
      setIsCreator(true);
      setIsApproved(true);
      localStorage.setItem('creatorStatus', 'approved');
      
      // 実際のアプリでは、APIで承認を実行
      console.log('Creator approved:', userId);
      
      return { success: true };
    } catch (error) {
      console.error('Failed to approve creator:', error);
      return { success: false, error: error.message };
    }
  };

  // クリエイター拒否（管理者用）
  const rejectCreator = async (userId) => {
    try {
      setCreatorStatus('rejected');
      setIsCreator(false);
      setIsApproved(false);
      localStorage.setItem('creatorStatus', 'rejected');
      
      // 実際のアプリでは、APIで拒否を実行
      console.log('Creator rejected:', userId);
      
      return { success: true };
    } catch (error) {
      console.error('Failed to reject creator:', error);
      return { success: false, error: error.message };
    }
  };

  // クリエイター状態をリセット
  const resetCreatorStatus = () => {
    setCreatorStatus('none');
    setIsCreator(false);
    setIsApproved(false);
    setCreatorData(null);
    localStorage.removeItem('creatorStatus');
    localStorage.removeItem('creatorData');
  };

  const value = {
    isCreator,
    isApproved,
    creatorStatus,
    creatorData,
    applyForCreator,
    approveCreator,
    rejectCreator,
    resetCreatorStatus,
    // 便利な状態チェック関数
    canCreatePosts: isCreator && isApproved,
    canAccessDashboard: isCreator && isApproved,
    isPendingApproval: creatorStatus === 'pending',
    isRejected: creatorStatus === 'rejected'
  };

  return (
    <CreatorContext.Provider value={value}>
      {children}
    </CreatorContext.Provider>
  );
};

export default CreatorContext;
