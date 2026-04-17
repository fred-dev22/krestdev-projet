import "dotenv/config";
import express from "express";
import morgan from "morgan";
import apiRouter from "./routes/api.route";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(morgan("dev"));
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Hello World!");
});

app.use("/api", apiRouter);

app.listen(port, () => {
  console.log(`Serveur en écoute sur http://localhost:${port}`);
});
