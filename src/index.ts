import express, { Request, Response } from "express";
import authRoutes from "./routes/auth";
import chatRoutes from "./routes/chat";
import githubRoutes from "./routes/github";
import ragRoutes from "./routes/rag";
import repositoriesRoutes from "./routes/repositories";
import userRoutes from "./routes/user";
import errorHandler from "./middlewares/errorHandler";
import notFound from "./middlewares/notFound";
import path from "path";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, "public")));

// Default route
app.get("/", (req: Request, res: Response) => {
  res.sendFile("public/index.html", { root: __dirname });
});

// Routes
app.use("/auth", authRoutes);
app.use("/chat", chatRoutes);
app.use("/github", githubRoutes);
app.use("/rag", ragRoutes);
app.use("/repositories", repositoriesRoutes);
app.use("/user", userRoutes);

// Middleware for handling 404 errors
app.use(notFound);

// Middleware for handling other errors
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
