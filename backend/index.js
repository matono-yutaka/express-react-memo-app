// backend/.env があればここで読み込む（DB の接続情報など）
require("dotenv").config();

const app = require("./app");
const connection = require("./db");

const PORT = Number(process.env.PORT ?? 3000);

// DB に繋がってから listen する（繋がらないのに API だけ動くと混乱しやすい）
connection.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
    process.exit(1);
  }

  console.log("DB connected!");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
