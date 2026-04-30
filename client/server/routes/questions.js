const express = require("express");
const router = express.Router();

router.post("/generate", (req, res) => {
    res.json({question: "tell me about a time you solved a problem."});
});

module.exports = router;