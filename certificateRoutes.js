
const express = require("express");
const multer = require("multer");
const {protect,adminOnly} = require("../middleware/authMiddleware");
const {searchCertificate,uploadExcel,downloadCertificate} =
require("../controllers/certificateController");

const router = express.Router();
const upload = multer({dest:"uploads/"});

router.get("/:id", protect, searchCertificate);
router.post("/upload", protect, adminOnly, upload.single("file"), uploadExcel);
router.get("/download/:id", protect, downloadCertificate);

module.exports = router;
