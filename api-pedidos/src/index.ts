import express from "express";
import dotenv from "dotenv";
import router from "./routes";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const app = express();
app.use(express.json());

app.use("/api", router);

const port = process.env.API_PORT || 3000;

app.listen(port, () => {
  console.log(`API de pedidos escuchando en http://localhost:${port}`);
});
