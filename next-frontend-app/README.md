# Next.js Frontend Template

Laravel API と連携する Next.js フロントエンドテンプレート。

## 導入済み

* Next.js
* TypeScript
* Tailwind CSS
* NextAuth
* SessionProvider
* Middleware

## 動作確認済み

### 商品一覧表示

Laravel API から商品一覧を取得して表示

### 認証機能

* Login
* Logout
* Session管理

### ページ保護

* /dashboard

未ログイン時は /login にリダイレクト

## 起動方法

```bash
npm install

npm run dev
```

## 環境変数

.env.local

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=xxxxxxxx
```

## 用途

* Laravel × Next.js 学習用
* 確認テスト用
* 個人開発用テンプレート

## 備考

Laravel API と連携して使用する。
