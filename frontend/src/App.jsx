import { useEffect, useState } from "react";
import { createMemo, deleteMemo, fetchMemos, updateMemo } from "./api/memosApi";
import { ErrorBanner } from "./components/ErrorBanner";
import { MemoForm } from "./components/MemoForm";
import { MemoList } from "./components/MemoList";
import "./App.css";

function App() {
  const [memos, setMemos] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState(null);

  // 初回マウント時だけ一覧を取得（依存配列 [] = 1回きり）
  useEffect(() => {
    void loadMemos();
  }, []);

  async function loadMemos() {
    setError(null);
    try {
      const list = await fetchMemos();
      setMemos(list);
    } catch (err) {
      setError(err.message || "ネットワークエラーが発生しました");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault(); // フォームのデフォルト送信（ページ全体のリロード）を止める
    setError(null);
    try {
      await createMemo({ title, content });
      setTitle("");
      setContent("");
      await loadMemos(); // 追加後に GET で一覧を取り直して画面を同期
    } catch (err) {
      setError(err.message || "ネットワークエラーが発生しました");
    }
  }

  async function handleDelete(id) {
    setError(null);
    try {
      await deleteMemo(id);
      await loadMemos();
    } catch (err) {
      setError(err.message || "ネットワークエラーが発生しました");
    }
  }

  async function handleEdit(memo) {
    const newTitle = prompt("新しいタイトル", memo.title);
    const newContent = prompt("新しい内容", memo.content);

    if (!newTitle || !newContent) return;

    setError(null);
    try {
      await updateMemo(memo.id, { title: newTitle, content: newContent });
      await loadMemos();
    } catch (err) {
      setError(err.message || "ネットワークエラーが発生しました");
    }
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">メモ</h1>
        <p className="app__lead">タイトルと内容を入力して追加できます。</p>
      </header>

      <ErrorBanner message={error} />

      <section className="card" aria-labelledby="new-memo-heading">
        <h2 id="new-memo-heading" className="card__title">
          新規メモ
        </h2>
        <MemoForm
          title={title}
          content={content}
          onTitleChange={setTitle}
          onContentChange={setContent}
          onSubmit={handleSubmit}
        />
      </section>

      <section className="card" aria-labelledby="list-heading">
        <h2 id="list-heading" className="card__title">
          一覧
        </h2>
        <MemoList memos={memos} onDelete={handleDelete} onEdit={handleEdit} />
      </section>
    </div>
  );
}

export default App;
