import express from "express";
import multer from "multer";

import {
  uploadModel,
  getAllModels,
  updateModel,
  deleteModel,
} from "../controllers/modelController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/upload", authMiddleware, upload.single("file"), uploadModel);
router.get("/", authMiddleware, getAllModels);
router.put("/:id", authMiddleware, upload.single("file"), updateModel);
router.delete("/:id", authMiddleware, deleteModel);

export default router;
