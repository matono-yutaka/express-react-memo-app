export function MemoForm({ title, content, onTitleChange, onContentChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="field">
        <label className="field__label" htmlFor="memo-title">
          タイトル
        </label>
        <input
          id="memo-title"
          className="input"
          type="text"
          name="title"
          autoComplete="off"
          placeholder="例：買い物リスト"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>
      <div className="field">
        <label className="field__label" htmlFor="memo-content">
          内容
        </label>
        <textarea
          id="memo-content"
          className="textarea"
          name="content"
          placeholder="メモの本文を書きます"
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
        />
      </div>
      <button className="btn btn--primary" type="submit">
        追加する
      </button>
    </form>
  );
}
