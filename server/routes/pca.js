const express = require("express");
const router = express.Router();
const { runPCA } = require("../controllers/pcaController");
const auth = require('../middleware/auth');


router.post("/",auth, runPCA);

module.exports = router;
