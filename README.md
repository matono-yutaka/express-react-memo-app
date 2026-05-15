# メモアプリ（Express + React）

今回初めてCursorを使用したアプリ開発を行いました。
日頃の学習の理解を深めることを目的とし、以下に重点を置いて開発しています。

・AI（Cursor）を活用した開発フローの理解
・データベース（MySQL）を用いたデータ管理の理解
・ReactとAPI連携の基礎理解

初心者向けに、**処理の流れが追いやすい**ようにフォルダを分けています（レイヤードDDDなどは入れていません）。

## フォルダ構成（ざっくり）

- **`backend/`**: API サーバー（Express + MySQL）
  - `index.js`: 起動（DBに繋いでサーバーを listen）
  - `app.js`: Express アプリの組み立て（ミドルウェアやルートの登録）
  - `routes/memos.js`: `/api/memos` の処理（一覧・追加・更新・削除）
  - `validators/memo.js`: 入力チェック（バリデーション）
  - `db.js`: DB接続設定
- **`frontend/`**: 画面（React + Vite）
  - `src/App.jsx`: 画面の状態と操作（追加・一覧・削除・編集）
  - `src/api/memosApi.js`: `fetch` で API を呼ぶだけの薄いコード
  - `src/components/`: 画面の部品（フォーム・一覧・エラー表示）

## 事前準備（MySQL）

このプロジェクトは MySQL に `memos` テーブルがある前提です（テーブル作成SQLは環境によって異なるので、必要なら自分の環境に合わせてください）。

## 環境変数（バックエンド）

未設定なら `backend/db.js` のデフォルト値が使われます。  
`backend/.env` を置くと（`backend` で `npm install` 済みなら）自動で読み込まれます。

- **`DB_HOST`**: 例 `localhost`
- **`DB_USER`**
- **`DB_PASSWORD`**
- **`DB_NAME`**
- **`DB_PORT`**: 例 `3306`
- **`PORT`**: API のポート（未設定なら **3000**）

## 起動方法（開発）

ターミナルを **2つ** 開いてください。

### 1) バックエンド

```bash
cd backend
npm install
npm run dev
```

### 2) フロントエンド

```bash
cd frontend
npm install
npm run dev
```

フロントは Vite の **プロキシ設定**で、`/api` を `http://localhost:3000` に転送します。  
そのためフロント側のコードは **`/api/...` の相対パス**で API を呼びます。

### （任意）フロントの API の向き先を固定したい場合

`frontend/.env` を作って以下を設定できます（末尾スラッシュなし推奨）。

```bash
VITE_API_BASE=http://localhost:3000
```

## よくあるつまずき

- **DB に繋がらない**: `backend` のログに `DB connection failed` が出ます。ユーザー名・パスワード・DB名・ポートを確認してください。
- **CORS エラー**: まずはこの README の通り **Vite の dev サーバー**から開いてください（`/api` プロキシ前提）。
