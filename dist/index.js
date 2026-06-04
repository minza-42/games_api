import { connectToDatabase } from "./config/db.js";
import cors from "cors";
import express from "express";
import commentRoutes from "./routes/commentRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;
app.use("/posts", postRoutes);
app.use("/games", gameRoutes);
app.use("/comments", commentRoutes);
connectToDatabase();
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
