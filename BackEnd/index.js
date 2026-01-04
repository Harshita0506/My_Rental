import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from "cors";

import connectToMongoose from "./src/config/mongoose.config.js";

import userRouter from "./src/features/users/user.route.js";
import roomRouter from "./src/features/rooms/room.route.js";
import historyRouter from "./src/features/history/history.route.js";
import favouriteRouter from "./src/features/favourite/favourite.route.js";
import requestRouter from "./src/features/request/request.router.js";
import relationshipRouter from "./src/features/relationship/relationship.router.js";
import searchRoomRouter from "./src/features/searchRooms/searchRooms.route.js";

dotenv.config();

const app = express();

/**
 * ✅ REQUIRED FOR RENDER (secure cookies behind proxy)
 */
app.set("trust proxy", 1);

/**
 * ✅ Middlewares (ORDER MATTERS)
 */
app.use(bodyParser.json());
app.use(cookieParser());

/**
 * ✅ CORS CONFIG (Vercel + Render SAFE)
 */
const corsOptions = {
  origin:
    process.env.NODE_ENV === "production"
      ? process.env.FRONTEND_URL
      : "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

/**
 * ✅ Health check route
 */
app.get("/", (req, res) => {
  res.json({ message: "Backend is working properly!" });
});

/**
 * ✅ API Routes
 */
app.use("/api/users", userRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/history", historyRouter);
app.use("/api/favourite", favouriteRouter);
app.use("/api/request", requestRouter);
app.use("/api/relationship", relationshipRouter);
app.use("/api/search", searchRoomRouter);

/**
 * ✅ Server start
 */
const port = process.env.PORT || 3000;

app.listen(port, async () => {
  await connectToMongoose();
  console.log(`🚀 Server running on port ${port}`);
});
