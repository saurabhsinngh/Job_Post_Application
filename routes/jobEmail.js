const express = require("express");
const router = express.Router();
const multer = require("multer");
const { jobEmailController } = require('../controllers');

// memory storage for resume
const upload = multer({ storage: multer.memoryStorage() });
router.post("/create", upload.single("resume"), jobEmailController.emailSend);

module.exports = router;
