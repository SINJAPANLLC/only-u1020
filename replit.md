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

## 現在の状態
- プロジェクトファイルはGitHubリポジトリからコピー済み
- 依存関係はインストール済み
- 設定ファイルはプレースホルダー値で設定済み
- Firebase設定はリポジトリのデフォルト値を使用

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
