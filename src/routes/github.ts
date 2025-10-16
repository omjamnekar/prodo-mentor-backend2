import { Router, Request, Response } from "express";

const router = Router();

// Handle GitHub webhook
router.post("/webhook", (req: Request, res: Response) => {
  // Placeholder logic for handling GitHub webhook
  res.json({ message: "GitHub webhook handled successfully" });
});

export default router;
