# Only-U Fans Platform

## プロジェクト概要
Only-UはFirebase、Supabase、MongoDBを統合したファンプラットフォームアプリケーションです。
クリエイターとファンをつなぐソーシャルメディアプラットフォームで、投稿管理、メッセージング、決済、ランキングシステムを備えています。

## 技術スタック

### フロントエンド
- React 19 with Vite
- React Router DOM
- Tailwind CSS
- Framer Motion (アニメーション)
- i18next (多言語対応: 日本語/英語)
- Headless UI

### バックエンド
- Express.js
- MongoDB (Mongoose)
- Firebase (Authentication, Realtime Database, Storage, Firestore)
- Supabase
- Cloudinary (画像・動画アップロード)

### 主要機能
1. **ユーザー認証**: Firebase Authenticationによるログイン/サインアップ
2. **メッセージング**: Firebase Realtime Databaseを使用したリアルタイムメッセージング
3. **投稿管理**: 画像・動画投稿、いいね、コメント機能
4. **ランキングシステム**: クリエイターとポストのランキング表示
5. **決済システム**: サブスクリプションと課金機能
6. **管理ダッシュボード**: ユーザー管理、コンテンツモデレーション、分析
7. **通知システム**: プッシュ通知とメール通知
8. **KYC/本人確認**: クリエイター登録時の本人確認

## プロジェクト構造

```
client/src/
├── Auth/               # 認証関連コンポーネント
├── components/         # Reactコンポーネント
│   └── pages/         # ページコンポーネント
│       └── admin/     # 管理者ページ
├── context/           # Reactコンテキスト (Auth, Language, Notification, etc.)
├── config/            # 設定ファイル (Firebase, Cloudinary)
├── Header/            # ヘッダーコンポーネント
├── i18n/              # 国際化設定
├── locales/           # 翻訳ファイル (en/ja)
├── utils/             # ユーティリティ関数
└── hooks/             # カスタムフック

server/
├── backend/           # MongoDB バックエンド
│   ├── models/       # Mongooseモデル
│   ├── controllers/  # コントローラー
│   └── routes/       # APIルート
├── routes.ts         # Express ルート設定
└── index.ts          # サーバーエントリーポイント
```

## 環境変数（必要な設定）

### Firebase
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_DATABASE_URL`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_MEASUREMENT_ID`

### Supabase
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Cloudinary
- `VITE_CLOUDINARY_CLOUD_NAME`
- `VITE_CLOUDINARY_API_KEY`
- `VITE_CLOUDINARY_API_SECRET`

### MongoDB
- `MONGO_URI`

## 最近の変更 (2025-10-19)

### ヘッダーとナビゲーション改善
- Header.jsx: ユーザーアイコンとユーザー名を表示
  - Firestoreからユーザーデータを取得
  - プロフィール画像を丸アイコンで表示
  - ユーザー名（displayName）を表示
  - クリックでプロフィールページへ遷移
  - ピンクグラデーションデザイン
  - data-testid属性追加

### Accountページ完全実装
- すべてのメニュー項目の遷移先を実装：
  - 決済バナー → /payment-methods
  - 通知バナー → /settings/notifications
  - プレミアムバナー → /premium
  - 設定 → /settings
  - アカウント切り替え → /switch-account
  - Terms of Use → /terms
  - Privacy Policy → /privacy
  - Legal Notice → /legal
  - Content Guidelines → /guidelines
  - Help → /settings/help
- フローティングボタン → /create-post
- クリエイター登録モーダル → /register-creator
- すべてのバナーとボタンにonClickアクション実装
- ピンクグラデーションデザイン統一
- data-testid属性完全実装

### BottomNavigation改善
- クリエイターダッシュボードの文字サイズを8pxに縮小
- より見やすく、スペース効率を改善

## 最近の変更 (2025-10-19)

### プロフィールページの実データ連携実装
- ProfilePage.jsx: Firestoreから実際のユーザーデータを取得して表示
- ユーザーの投稿をFirestoreから取得（新しい順にソート）
- フォロー/フォロー解除機能（Firestoreに保存）
- サブスクリプションプラン表示（Firestoreから取得）
- ジャンル別ランキング表示（Firestoreから取得）
- 自分のプロフィールと他人のプロフィールの表示切り替え
- すべてのインタラクティブ要素にdata-testid属性追加

### プロフィール編集ページ機能強化
- EditProfilePage.jsx: Firestoreからユーザーデータを取得して初期表示
- プロフィール情報編集（名前、絵文字、ユーザー名、自己紹介、メール、ウェブサイト、生年月日、場所）
- プロフィール画像とカバー画像のアップロード（base64形式）
- サブスクリプションプラン管理機能:
  - プラン追加: タイトル、絵文字、価格、投稿数、説明、おすすめフラグ
  - プラン編集: 既存プランの内容変更
  - プラン削除: 確認ダイアログ付き削除
- プライバシー設定（プライベートアカウント、メッセージ受信、オンライン状態表示、タグ付け許可）
- Firestoreへの保存機能
- ピンクグラデーションデザイン統一
- すべてのインタラクティブ要素にdata-testid属性追加

### メッセージページフォロー統合
- メッセージページからフォローしているユーザーとチャット開始可能
- フィルター機能: すべて/未読
- 未読メッセージバッジ（ピンクグラデーション、パルスアニメーション）
- 空の状態デザイン改善
- data-testid属性: すべてのインタラクティブ要素と表示要素

### Feedページの本編視聴ボタンテキスト変更
- 「本編（36分）を視聴する」→「本編を視聴する」に変更
- data-testid属性追加: button-watch-main-video
- ピンクグラデーションデザイン維持

### Feedページの投稿情報動的表示実装
- タイトル: 投稿データのtitleフィールドから動的に表示（data-testid: video-title）
- 説明文: 投稿データのdescriptionフィールドから動的に表示（data-testid: video-description）
- タグ: 投稿データのtagsフィールドから動的に表示（data-testid: video-tags, tag-{tagName}）
- 投稿日時: createdAtから「○分前」「○時間前」「○日前」を自動計算（data-testid: post-time-ago）
- 公開期限: createdAtから30日後の日付を「MM/DD まで公開」形式で表示（data-testid: post-expiration）
- すべてのインタラクティブ要素にdata-testid属性追加

### Feedページのアイコンアクション機能実装
- 共有ボタン: Web Share APIまたはクリップボードにURLコピー（data-testid: button-share）
- その他オプション: 通報、興味なし、ブロック機能（data-testid: button-more-options）
- スワイプボタン: 次の投稿へ移動（data-testid: button-swipe-next）
- クリエイタープロフィール: プロフィールページへ遷移（data-testid: button-creator-profile）
- いいねボタン: いいね/解除のトグル機能、ピンク色アニメーション（data-testid: button-like, count-likes）
- ブックマークボタン: 保存/解除のトグル機能、ピンク色アニメーション（data-testid: button-bookmark, count-bookmarks）
- コメントボタン: コメントセクションへ移動（data-testid: button-comment, count-comments）
- 音量ボタン: ミュート/解除のトグル機能（data-testid: button-mute）
- フルスクリーンボタン: フルスクリーン表示切り替え（data-testid: button-fullscreen）
- すべてのアイコンにスムーズなアニメーション（scale、hover、pulse）

### Feedページのヘッダー簡素化
- 「おすすめ」と「フォロー中」のタブを削除
- ヘッダーには共有ボタンとその他オプションボタンのみを右側に配置
- よりシンプルでクリーンなUIに変更

### Feedページの背景コンテンツ表示改善
- blurオーバーレイを削除して投稿コンテンツをはっきり表示
- 動画と画像を直接表示（VideoPlayerコンポーネントからネイティブvideo要素に変更）
- エラーハンドリング追加（画像/動画読み込み失敗時のフォールバック）
- 投稿順序: createdAtの降順（新しい順）でソート済み
- サムネイルとコンテンツの適切な表示

### Admin通知システム実装
- Admin管理画面 (`/admin/notifications`) から全ユーザーにプッシュ通知を送信可能
- HOMEページ (`/home`) にピンクグラデーションの通知表示
- localStorageベースのユーザーごとの既読管理
- 通知API: GET/POST/PATCH/DELETE エンドポイント実装
- すべてのインタラクティブ要素にdata-testid属性追加

### 投稿ライブラリページ機能強化
- Stats Cards（購入済み、保存済み、いいね、視聴履歴）にクリックアクション実装
- クリックすると対応するタブに切り替わり、関連コンテンツを表示
- すべてのカードをピンクグラデーションに統一
- スムーズなホバー・タップアニメーション（scale: 1.05 / 0.95）
- data-testid属性: card-purchased, card-saved, card-liked, card-viewing-history

### おすすめジャンル ナビゲーション修正
- RecommendedGenres.jsx: handleGenreClick関数を修正し、翻訳済みジャンル名を使用
- 各ジャンルカード（運営Pik UP、ハメ撮り、オナニー等）クリックで正しくGenreDataPageに遷移
- i18nextによる多言語対応（genres.{nameKey}から翻訳取得）
- すべてのジャンルカードにdata-testid属性（genre-card-${nameKey}）

### ランキングシステム強化
- 購入金額ソート: 総合ランキングを購入金額（purchaseAmount）の高い順に表示
- NEW判定ロジック: isPostNew関数により作成から3日以内の投稿にNEWラベル自動表示
- データフィールド: 各ランキング期間（Daily/Weekly/Monthly/All time）にpurchaseAmountとcreatedAt追加
- ピンクグラデーション統一: ランク番号バッジをfrom-pink-500 to-pink-600に変更
- data-testid属性: NEWラベル（new-badge-${id}）、ランクバッジ（rank-badge-${rank}）

### 運営Pick UP機能実装
- Admin管理画面: 投稿を選択して運営Pick UPに追加・削除・並び替え可能（/admin/featured-pickup）
- API実装: GET/POST/PATCH/DELETE エンドポイント（/api/featured-pickup）
- 投稿リストAPI: 全投稿取得エンドポイント（/api/posts）
- 実データ連携: 投稿者のアバター、ユーザー名、フォロワー数を実際のデータから表示
- ドラッグ&ドロップ: Framer Motion Reorder.Groupによる直感的な順序変更
- ホーム画面表示: API経由で運営Pick UP投稿を動的に取得して表示
- data-testid属性: すべてのインタラクティブ要素と表示要素に追加

## 現在の状態
- プロジェクトファイルはGitHubリポジトリからコピー済み
- 依存関係はインストール済み
- 設定ファイルはプレースホルダー値で設定済み
- Firebase設定はリポジトリのデフォルト値を使用
- UI完成、ピンクグラデーションデザイン統一済み

## 次のステップ
1. 必要な外部サービスのAPIキー・認証情報を設定
2. MongoDBデータベースの接続設定
3. Cloudinaryのアップロードプリセットを設定
4. アプリケーションの起動とテスト

## 開発モード
```bash
npm run dev
```

## 注意事項
- Firebase、Supabase、Cloudinary、MongoDBの設定情報が必要です
- 本番環境へのデプロイ前に、セキュリティルールと環境変数の適切な設定が必要です
