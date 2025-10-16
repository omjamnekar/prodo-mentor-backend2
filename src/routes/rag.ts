import { Router, Request, Response } from "express";

const router = Router();

// Get RAG data
router.get("/", (req: Request, res: Response) => {
  // Placeholder logic for fetching RAG data
  res.json({ message: "RAG data fetched successfully" });
});

export default router;
