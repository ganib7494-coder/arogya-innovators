require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const memberRoutes = require("./routes/memberRoutes");
const chatRoutes = require("./routes/chatRoutes");
const symptomRoutes = require("./routes/symptomRoutes");
const referralRoutes = require("./routes/referralRoutes");
const facilityRoutes = require("./routes/facilityRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8000;

const username = encodeURIComponent(process.env.MONGO_USERNAME);
const password = encodeURIComponent(process.env.MONGO_PASSWORD);

const MONGO_URI =
    `mongodb+srv://${username}:${password}@${process.env.MONGO_CLUSTER}/${process.env.MONGO_DATABASE}?retryWrites=true&w=majority`;

console.log("Connecting to MongoDB Atlas...");
console.log("Cluster:", process.env.MONGO_CLUSTER);
console.log("Database:", process.env.MONGO_DATABASE);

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
        console.error(error.message);
    });

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Arogya Innovators Healthcare Chatbot API is running",
        version: "1.0.0"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        server: "running",
        database: mongoose.connection.name || "not connected",
        databaseStatus:
            mongoose.connection.readyState === 1
                ? "connected"
                : "disconnected"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/referrals", referralRoutes);
app.use("/api/facilities", facilityRoutes);

console.log("Routes mounted: /api/auth, /api/members, /api/chat, /api/symptoms, /api/referrals, /api/facilities");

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
        const Referral = require("./models/Referral");

        const totalMembers = await Member.countDocuments();
        const totalAssessments = await SymptomAssessment.countDocuments();
        const emergencyCases = await SymptomAssessment.countDocuments({ triageLevel: "EMERGENCY" });
        const totalReferrals = await Referral.countDocuments();

        const recentAssessments = await SymptomAssessment.find()
            .sort({ createdAt: -1 })
            .limit(10)
            .select("symptoms triageLevel language createdAt");

        res.status(200).json({
            success: true,
            stats: {
                totalMembers,
                totalAssessments,
                emergencyCases,
                totalReferrals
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
