const Facility = require("../models/Facility");

// Sample/demo facility data for West Godavari district
// NOTE: This is DEMO data for hackathon demonstration purposes.
// Actual facility data should be sourced from official government records.
const sampleFacilities = [
    {
        name: "West Godavari District Hospital (Sample)",
        facilityType: "DISTRICT_HOSPITAL",
        district: "West Godavari",
        mandal: "Eluru",
        village: "Eluru",
        address: "District Hospital Road, Eluru, West Godavari, AP",
        phone: "08812-230000",
        latitude: 16.7107,
        longitude: 81.0952,
        services: ["Emergency", "General Medicine", "Surgery", "Maternity", "Pediatrics", "Diagnostics"],
        emergencyAvailable: true,
        workingHours: "24/7",
        isSampleData: true
    },
    {
        name: "Eluru PHC (Sample)",
        facilityType: "PHC",
        district: "West Godavari",
        mandal: "Eluru",
        village: "Eluru",
        address: "Main Road, Eluru, West Godavari, AP",
        phone: "08812-234567",
        latitude: 16.7107,
        longitude: 81.0952,
        services: ["General Medicine", "Maternity", "Immunization", "Basic Diagnostics"],
        emergencyAvailable: false,
        workingHours: "8:00 AM - 4:00 PM",
        isSampleData: true
    },
    {
        name: "Tadepalligudem PHC (Sample)",
        facilityType: "PHC",
        district: "West Godavari",
        mandal: "Tadepalligudem",
        village: "Tadepalligudem",
        address: "GNT Road, Tadepalligudem, West Godavari, AP",
        phone: "08818-223344",
        latitude: 16.8107,
        longitude: 81.5272,
        services: ["General Medicine", "Maternity", "Immunization", "Basic Diagnostics"],
        emergencyAvailable: false,
        workingHours: "8:00 AM - 4:00 PM",
        isSampleData: true
    },
    {
        name: "Bhimavaram CHC (Sample)",
        facilityType: "CHC",
        district: "West Godavari",
        mandal: "Bhimavaram",
        village: "Bhimavaram",
        address: "Hospital Road, Bhimavaram, West Godavari, AP",
        phone: "08816-227788",
        latitude: 16.5407,
        longitude: 81.5232,
        services: ["General Medicine", "Surgery", "Maternity", "Pediatrics", "Emergency"],
        emergencyAvailable: true,
        workingHours: "24/7",
        isSampleData: true
    },
    {
        name: "Narasapur PHC (Sample)",
        facilityType: "PHC",
        district: "West Godavari",
        mandal: "Narasapur",
        village: "Narasapur",
        address: "Main Road, Narasapur, West Godavari, AP",
        phone: "08814-245678",
        latitude: 16.4407,
        longitude: 81.6932,
        services: ["General Medicine", "Maternity", "Immunization"],
        emergencyAvailable: false,
        workingHours: "8:00 AM - 4:00 PM",
        isSampleData: true
    },
    {
        name: "Palakollu Sub-Centre (Sample)",
        facilityType: "SUB_CENTER",
        district: "West Godavari",
        mandal: "Palakollu",
        village: "Palakollu",
        address: "Village Road, Palakollu, West Godavari, AP",
        phone: "08814-256789",
        latitude: 16.5207,
        longitude: 81.7332,
        services: ["Basic Checkup", "Immunization", "Maternal Care"],
        emergencyAvailable: false,
        workingHours: "9:00 AM - 3:00 PM",
        isSampleData: true
    },
    {
        name: "Tanuku PHC (Sample)",
        facilityType: "PHC",
        district: "West Godavari",
        mandal: "Tanuku",
        village: "Tanuku",
        address: "Main Road, Tanuku, West Godavari, AP",
        phone: "08819-234567",
        latitude: 16.7507,
        longitude: 81.6832,
        services: ["General Medicine", "Maternity", "Immunization", "Basic Diagnostics"],
        emergencyAvailable: false,
        workingHours: "8:00 AM - 4:00 PM",
        isSampleData: true
    },
    {
        name: "Kovvur PHC (Sample)",
        facilityType: "PHC",
        district: "West Godavari",
        mandal: "Kovvur",
        village: "Kovvur",
        address: "Main Road, Kovvur, West Godavari, AP",
        phone: "08813-245678",
        latitude: 17.0107,
        longitude: 81.7332,
        services: ["General Medicine", "Maternity", "Immunization"],
        emergencyAvailable: false,
        workingHours: "8:00 AM - 4:00 PM",
        isSampleData: true
    },
    {
        name: "Nidadavole PHC (Sample)",
        facilityType: "PHC",
        district: "West Godavari",
        mandal: "Nidadavole",
        village: "Nidadavole",
        address: "Main Road, Nidadavole, West Godavari, AP",
        phone: "08813-256789",
        latitude: 16.9107,
        longitude: 81.6732,
        services: ["General Medicine", "Maternity", "Immunization"],
        emergencyAvailable: false,
        workingHours: "8:00 AM - 4:00 PM",
        isSampleData: true
    },
    {
        name: "Chintalapudi PHC (Sample)",
        facilityType: "PHC",
        district: "West Godavari",
        mandal: "Chintalapudi",
        village: "Chintalapudi",
        address: "Main Road, Chintalapudi, West Godavari, AP",
        phone: "08823-234567",
        latitude: 17.0507,
        longitude: 80.9832,
        services: ["General Medicine", "Maternity", "Immunization"],
        emergencyAvailable: false,
        workingHours: "8:00 AM - 4:00 PM",
        isSampleData: true
    }
];

const facilityController = {
    getAllFacilities: async (req, res) => {
        try {
            const { district, mandal, type } = req.query;
            const filter = {};

            if (district) filter.district = district;
            if (mandal) filter.mandal = mandal;
            if (type) filter.facilityType = type;

            // Try to fetch from DB first
            let facilities = [];
            try {
                facilities = await Facility.find(filter).sort({ facilityType: 1, name: 1 });
            } catch (dbError) {
                console.error("Facility DB query failed, using sample data:", dbError.message);
            }

            // If DB is empty or failed, use sample data
            if (facilities.length === 0) {
                facilities = sampleFacilities.filter(f => {
                    if (district && f.district.toLowerCase() !== district.toLowerCase()) return false;
                    if (mandal && f.mandal.toLowerCase() !== mandal.toLowerCase()) return false;
                    if (type && f.facilityType !== type) return false;
                    return true;
                });
            }

            res.status(200).json({
                success: true,
                count: facilities.length,
                data: facilities,
                note: "Sample/demo facility data. Actual verified facility data should be sourced from official government records."
            });
        } catch (error) {
            console.error("Get facilities error:", error);
            res.status(500).json({
                success: false,
                message: "Failed to fetch facilities"
            });
        }
    },

    getFacilityById: async (req, res) => {
        try {
            // Try DB first
            let facility = null;
            try {
                facility = await Facility.findById(req.params.id);
            } catch (dbError) {
                // Invalid ObjectId or DB issue
            }

            if (!facility) {
                // Try sample data by matching name or index
                const sampleIndex = parseInt(req.params.id);
                if (!isNaN(sampleIndex) && sampleIndex >= 0 && sampleIndex < sampleFacilities.length) {
                    facility = sampleFacilities[sampleIndex];
                }
            }

            if (!facility) {
                return res.status(404).json({
                    success: false,
                    message: "Facility not found"
                });
            }

            res.status(200).json({
                success: true,
                data: facility
            });
        } catch (error) {
            console.error("Get facility by ID error:", error);
            res.status(500).json({
                success: false,
                message: "Failed to fetch facility"
            });
        }
    }
};

module.exports = facilityController;