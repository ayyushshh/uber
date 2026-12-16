import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  express.json({
    limit: "16kb",
  }),
);
app.use(cors({ origin: "*" })); // after frontend implementation will be complete
app.use(cookieParser());
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// importing the routes
import userRoutes from "./routes/user.routes.js";
import captainRoutes from "./routes/captain.routes.js";
import mapRoutes from "./routes/maps.routes.js";

// routes declaration
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/captain", captainRoutes);
app.use("/map", mapRoutes);

export default app;
