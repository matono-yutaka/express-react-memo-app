const express = require("express");
const { validateMemoPayload } = require("../validators/memo");

// app.use("/api/memos", ...) でマウントされるので、ここでは "/" が /api/memos を指す
function createMemoRouter(connection) {
  const router = express.Router();

  router.get("/", (req, res) => {
    connection.query("SELECT * FROM memos", (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "DB error" });
      }

      res.json(results);
    });
  });

  router.post("/", (req, res) => {
    const { errors, normalizedTitle, normalizedContent } = validateMemoPayload(req.body);
    if (errors.length > 0) {
      // 400 = クライアントの入力ミス。フロントは details の message を表示できる
      return res.status(400).json({ error: "Validation failed", details: errors });
    }

    // ? はプレースホルダ（値を後から安全に埋め込む。文字列連結で SQL を作ると危険）
    const sql = `
      INSERT INTO memos (title, content)
      VALUES (?, ?)
    `;

    connection.query(sql, [normalizedTitle, normalizedContent], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "DB insert error" });
      }

      // mysql2 の insertId は、今 INSERT した行の id
      res.json({
        message: "Memo created",
        id: results.insertId,
      });
    });
  });

  router.delete("/:id", (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM memos WHERE id = ?";

    connection.query(sql, [id], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Delete failed" });
      }

      res.json({ message: "Deleted" });
    });
  });

  router.put("/:id", (req, res) => {
    const id = req.params.id; // URL の :id がここに入る（例: /api/memos/3 → "3"）
    const { errors, normalizedTitle, normalizedContent } = validateMemoPayload(req.body);

    if (errors.length > 0) {
      return res.status(400).json({ error: "Validation failed", details: errors });
    }

    const sql = `
      UPDATE memos
      SET title = ?, content = ?
      WHERE id = ?
    `;

    connection.query(sql, [normalizedTitle, normalizedContent, id], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Update failed" });
      }

      res.json({ message: "Updated" });
    });
  });

  return router;
}

module.exports = { createMemoRouter };
