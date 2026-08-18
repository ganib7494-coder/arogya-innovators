const mongoose = require("mongoose");

const facilitySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Facility name is required"],
            trim: true
        },
        facilityType: {
            type: String,
            enum: {
                values: ["SUB_CENTER", "PHC", "CHC", "DISTRICT_HOSPITAL", "OTHER"],
                message: "Invalid facility type"
            },
            required: [true, "Facility type is required"]
        },
        district: {
            type: String,
            required: [true, "District is required"],
            default: "West Godavari"
        },
        mandal: {
            type: String,
            default: ""
        },
        village: {
            type: String,
            default: ""
        },
        address: {
            type: String,
            default: ""
        },
        phone: {
            type: String,
            default: ""
        },
        latitude: {
            type: Number,
            default: null
        },
        longitude: {
            type: Number,
            default: null
        },
        services: {
            type: [String],
            default: []
        },
        emergencyAvailable: {
            type: Boolean,
            default: false
        },
        workingHours: {
            type: String,
            default: ""
        },
        isSampleData: {
            type: Boolean,
            default: true,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Facility", facilitySchema);