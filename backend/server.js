
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const app = express();

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "OK SUCCESS"
    });
});

connectDB();

app.listen(500, () => {
    console.log("Server is running on port: 500");
    console.log("Success");
});
