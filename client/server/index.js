const express = require("express");
const cors = require("cors");

const app = express();
const questionsRoute = require("./routes/questions");

console.log("questionsRoute type:", typeof questionsRoute);
console.log("questionsRoute value:", questionsRoute);

require("dotenv").config();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/questions", questionsRoute);

app.get("/", (req, res) => {
    res.send("API is running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});