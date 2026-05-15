export function MemoList({ memos, onDelete, onEdit }) {
  if (memos.length === 0) {
    return <p className="memo-empty">メモはまだありません。上のフォームから追加してください。</p>;
  }

  return (
    <ul className="memo-list">
      {memos.map((memo) => (
        <li key={memo.id} className="memo-card">
          <h3 className="memo-card__title">{memo.title}</h3>
          <p className="memo-card__body">{memo.content}</p>
          <div className="memo-card__actions">
            <button className="btn btn--ghost" type="button" onClick={() => onEdit(memo)}>
              編集
            </button>
            <button className="btn btn--danger" type="button" onClick={() => onDelete(memo.id)}>
              削除
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
