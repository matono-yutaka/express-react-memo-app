const express = require("express");
const cors = require("cors");
const connection = require("./db");
const { createMemoRouter } = require("./routes/memos");

const app = express();

app.use(cors());
// POST の JSON ボディを req.body にパースする（これがないとフロントからの JSON が届かない）
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Express!");
});

// /api/memos 以下は routes/memos.js に集約（例: GET /api/memos → ルータ内では GET /）
app.use("/api/memos", createMemoRouter(connection));

module.exports = app;
