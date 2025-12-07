const express = require("express");
const router = express.Router();
const { applyPCA } = require("../controllers/pca.controller");

router.post("/pca", applyPCA);

module.exports = router;
