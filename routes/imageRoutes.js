const express = require("express");
const router = express.Router();

const imageController = require("../controllers/imageController");
const upload = require("../middleware/upload");

// Create Image
router.post("/", upload.single("image"), imageController.createImage);

// Get All Images
router.get("/", imageController.getAllImages);

// Get Image By ID
router.get("/:id", imageController.getImageById);

// Update Image
router.put("/:id", upload.single("image"), imageController.updateImage);

// Delete Image
router.delete("/:id", imageController.deleteImage);

module.exports = router;