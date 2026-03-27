const express = require("express");
const router = express.Router();
const multer = require("multer");
const mongoose = require("mongoose");
const { GridFSBucket } = require("mongodb");

let bucket;

const conn = mongoose.connection;

conn.once("open", () => {
  bucket = new GridFSBucket(conn.db, {
    bucketName: "uploads",
  });
  console.log("Bucket ready");
});

const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.json({ msg: "No file" });
  }

  const stream = bucket.openUploadStream(req.file.originalname);
  stream.end(req.file.buffer);

  stream.on("finish", () => {
    res.json({ msg: "Upload ho gaya ✅" });
  });
});

module.exports = router;