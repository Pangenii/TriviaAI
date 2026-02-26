const express = require("express");
const router = express.Router();
const { randomQuestion, pushQuestion } = require("../Controllers/question.controller")

router.get("/random", randomQuestion);
router.post("/push", pushQuestion);

module.exports = router;