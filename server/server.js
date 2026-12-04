
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

app.get("/api/status", (req, res) => {
    res.json({
        message: "LocalDrop Server is Running",
        status: "Online"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`LocalDrop running on port ${PORT}`);
});
