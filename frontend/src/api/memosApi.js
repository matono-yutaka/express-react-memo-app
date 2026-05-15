// 未設定なら相対パス（Vite の dev では proxy が /api をバックエンドへ転送）
const API_BASE = (import.meta.env.VITE_API_BASE ?? "").replace(/\/$/, "");

function url(path) {
  return `${API_BASE}${path}`;
}

function errorMessageFromResponse(res, data) {
  if (res.ok) return null;
  if (data && typeof data === "object") {
    if (Array.isArray(data.details) && data.details.length > 0) {
      const msgs = data.details.map((d) => d?.message).filter(Boolean);
      if (msgs.length > 0) return msgs.join(" ");
    }
    if (typeof data.error === "string") return data.error;
  }
  return `リクエストに失敗しました (${res.status})`;
}

// 失敗時は例外にして App.jsx の try/catch でメッセージ表示しやすくする
async function readJson(res) {
  const data = await res.json();
  if (!res.ok) {
    const message = errorMessageFromResponse(res, data);
    throw new Error(message);
  }
  return data;
}

export async function fetchMemos() {
  const res = await fetch(url("/api/memos"));
  const data = await readJson(res);
  return Array.isArray(data) ? data : [];
}

export async function createMemo({ title, content }) {
  const res = await fetch(url("/api/memos"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content }),
  });
  return readJson(res); // 成功時は { message, id } など
}

export async function deleteMemo(id) {
  const res = await fetch(url(`/api/memos/${id}`), { method: "DELETE" });
  return readJson(res);
}

export async function updateMemo(id, { title, content }) {
  const res = await fetch(url(`/api/memos/${id}`), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content }),
  });
  return readJson(res);
}
