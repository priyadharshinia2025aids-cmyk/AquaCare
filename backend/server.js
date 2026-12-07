
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();
console.log("JWT_SECRET loaded:", Boolean(process.env.JWT_SECRET));
connectDB();

const authRoutes = require("./routes/authroutes");
const userRoutes = require("./routes/userRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const app = express();

const allowedorigins = [
    "http://localhost:5174"
];

const corsOptions = {
    origin: function(origin, callback) {
        if (!origin) {
            return callback(null, true);
        }

        if (allowedorigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());

app.use(limiter);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errormiddleware);

app.listen(500, () => {
    console.log("Server is running on port 500");
});
