import { Router, Request, Response } from "express";

const router = Router();

// Get user info
router.get("/", (req: Request, res: Response) => {
  // Placeholder logic for fetching user info
  res.json({ message: "User info fetched successfully" });
});

// Update user info
router.put("/", (req: Request, res: Response) => {
  // Placeholder logic for updating user info
  res.json({ message: "User info updated successfully" });
});

export default router;
