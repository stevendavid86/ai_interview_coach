const express = require("express");
const router = express.Router();

router.post("/generate", async (req, res) => {
    const question = await Prisma.question.create({
        data: {
            text: "tell me about a time you solved a problem."
        }
    })

    res.json(question);
});

module.exports = router;