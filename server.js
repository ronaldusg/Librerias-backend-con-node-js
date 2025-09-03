import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";

import tareasRoutes from "./routes/tareasRoutes.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/tareas", tareasRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});