// routes/applications.js
import express from "express";
import { createApplication, getApplications, updateApplication, deleteApplication } from "../controllers/applicationController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createApplication); // Create
router.get("/", authMiddleware, getApplications);    // Read all
router.put("/:id", authMiddleware, updateApplication);
router.delete("/:id", authMiddleware, deleteApplication);

export default router;
