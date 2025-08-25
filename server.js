import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname));

const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en:`);
  console.log(`👉 http://127.0.0.1:${PORT}`);
  console.log(`👉 http://localhost:${PORT}`);
  console.log(`👉 http://192.168.1.108:${PORT} (si estás en la misma red)`);
});
