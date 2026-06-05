# Laravel API Template

Laravel + Next.js 構成で使用する Laravel API テンプレート。

## 導入済み

* Laravel Sail
* Sanctum
* CORS設定
* API Route
* 認証API

## 動作確認済み

### 商品一覧取得

GET /api/products

### 認証機能

POST /api/login

### 認証ユーザー取得

GET /api/user

## 起動方法

```bash
cp .env.example .env

composer install

./vendor/bin/sail up -d

./vendor/bin/sail artisan migrate
```

## 用途

* Laravel × Next.js 学習用
* 確認テスト用
* 個人開発用テンプレート

## 備考

Next.js フロントエンドと連携して使用する。
