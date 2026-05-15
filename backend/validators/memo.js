const TITLE_MAX_LEN = 255;
const CONTENT_MAX_LEN = 65535;

// DB に入れる前に「形が正しいか」をまとめてチェック。問題があれば errors に理由を溜める
function validateMemoPayload(body) {
  const errors = [];
  const { title, content } = body ?? {};

  if (title === undefined || title === null) {
    errors.push({ field: "title", message: "title は必須です" });
  } else if (typeof title !== "string") {
    errors.push({ field: "title", message: "title は文字列である必要があります" });
  } else {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      errors.push({ field: "title", message: "title を空にはできません" });
    } else if (trimmed.length > TITLE_MAX_LEN) {
      errors.push({
        field: "title",
        message: `title は ${TITLE_MAX_LEN} 文字以内にしてください`,
      });
    }
  }

  if (content === undefined || content === null) {
    errors.push({ field: "content", message: "content は必須です" });
  } else if (typeof content !== "string") {
    errors.push({
      field: "content",
      message: "content は文字列である必要があります",
    });
  } else if (content.length > CONTENT_MAX_LEN) {
    errors.push({
      field: "content",
      message: `content は ${CONTENT_MAX_LEN} 文字以内にしてください`,
    });
  } else {
    const trimmed = content.trim();
    if (trimmed.length === 0) {
      errors.push({
        field: "content",
        message: "content を空にはできません",
      });
    }
  }

  return {
    errors,
    // 保存時は前後の空白を除いた title を使う（content は長さチェック後にそのまま保存用に渡す）
    normalizedTitle: typeof title === "string" ? title.trim() : null,
    normalizedContent: typeof content === "string" ? content : null,
  };
}

module.exports = { validateMemoPayload };
