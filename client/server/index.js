const express = require("express");
const cors = require("cors");

const app = express();
const questionsRoute = require("./routes/questions");

require("dotenv").config();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server running on port ${PORT}');
});

app.use("/questions", questionRoute);
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});