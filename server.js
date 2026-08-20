require("dotenv").config();

const dns = require("dns");
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const helmet = require("helmet");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const authRoutes = require("./routes/authRoutes");
const memberRoutes = require("./routes/memberRoutes");
const chatRoutes = require("./routes/chatRoutes");
const symptomRoutes = require("./routes/symptomRoutes");
const facilityRoutes = require("./routes/facilityRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8000;

const username = process.env.MONGO_USERNAME;
const password = process.env.MONGO_PASSWORD;
const cluster = process.env.MONGO_CLUSTER;
const database = process.env.MONGO_DATABASE;

const missingVars = [];
if (!username) missingVars.push("MONGO_USERNAME");
if (!password) missingVars.push("MONGO_PASSWORD");
if (!cluster) missingVars.push("MONGO_CLUSTER");
if (!database) missingVars.push("MONGO_DATABASE");

if (missingVars.length > 0) {
    console.error("❌ Missing MongoDB environment variables:", missingVars.join(", "));
}

const encodedUsername = username ? encodeURIComponent(username) : "undefined";
const encodedPassword = password ? encodeURIComponent(password) : "undefined";

const MONGO_URI =
    `mongodb+srv://${encodedUsername}:${encodedPassword}@${cluster || "undefined"}/${database || "undefined"}?retryWrites=true&w=majority`;

console.log("Connecting to MongoDB Atlas...");
console.log("Cluster:", cluster || "not set");
console.log("Database:", database || "not set");

mongoose
    .connect(MONGO_URI, {
        serverSelectionTimeoutMS: 15000,
        family: 4
    })
    .then(() => {
        console.log("✅ MongoDB Atlas connected successfully");
        console.log("✅ Database:", mongoose.connection.name);
    })
    .catch((error) => {
        console.error("❌ MongoDB connection failed:");
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        console.error("Error code:", error.code);
    });

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Arogya Innovators Healthcare Chatbot API is running",
        version: "1.0.0"
    });
});

app.get("/api/health", (req, res) => {
    const dbStatus = mongoose.connection.readyState === 1
        ? "connected"
        : mongoose.connection.readyState === 2
            ? "connecting"
            : "disconnected";

    res.json({
        server: "running",
        database: process.env.MONGO_DATABASE || "not configured",
        databaseStatus: dbStatus
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/facilities", facilityRoutes);

console.log("Routes mounted: /api/auth, /api/members, /api/chat, /api/symptoms, /api/facilities");

app.get("/api/phcs", (req, res) => {
    const samplePHCs = [
        {
            name: "West Godavari District Hospital",
            district: "West Godavari",
            mandal: "Eluru",
            type: "DISTRICT_HOSPITAL",
            phone: "",
            latitude: "",
            longitude: ""
        },
        {
            name: "Example Primary Health Centre",
            district: "West Godavari",
            mandal: "Example Mandal",
            type: "PHC",
            phone: "",
            latitude: "",
            longitude: ""
        }
    ];

    let filtered = samplePHCs;

    if (req.query.district) {
        filtered = filtered.filter(phc => phc.district.toLowerCase() === req.query.district.toLowerCase());
    }

    if (req.query.mandal) {
        filtered = filtered.filter(phc => phc.mandal.toLowerCase() === req.query.mandal.toLowerCase());
    }

    res.status(200).json({
        success: true,
        count: filtered.length,
        data: filtered,
        note: "Sample data. Replace with actual PHC data from government sources."
    });
});

app.get("/api/admin/stats", async (req, res) => {
    try {
        const Member = require("./models/Member");
        const SymptomAssessment = require("./models/SymptomAssessment");

        const totalMembers = await Member.countDocuments();
        const totalAssessments = await SymptomAssessment.countDocuments();
        const emergencyCases = await SymptomAssessment.countDocuments({ triageLevel: "EMERGENCY" });

        const recentAssessments = await SymptomAssessment.find()
            .sort({ createdAt: -1 })
            .limit(10)
            .select("symptoms triageLevel language createdAt");

        res.status(200).json({
            success: true,
            stats: {
                totalMembers,
                totalAssessments,
                emergencyCases
            },
            recentAssessments
        });
    } catch (error) {
        console.error("Admin stats error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch admin stats"
        });
    }
});

app.use((err, req, res, next) => {
    console.error("Unhandled error:", err.message);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
