
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const coordinatorRoutes = require("./routes/coordinatorRoutes");
const hodRoutes = require("./routes/hodRoutes");
// Middleware

app.use(cors());
app.use(express.json());
// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/coordinator", coordinatorRoutes);
app.use("/api/hod", hodRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("SkillSphere Backend is running!");
});

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`SkillSphere server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
