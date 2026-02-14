import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { connectDB } from "./db/connectDb.js";
import authRoutes from "./routes/auth.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(express.json()); // allow us to parse request body
app.use(cookieParser()); // allow us to parse incoming cookies

app.use("/api/auth", authRoutes);

app.listen(PORT, async () => {
  await connectDB();
  console.log("Server is running at port: ", PORT);
});
