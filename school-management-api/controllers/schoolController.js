const db = require("../config/db");
const getDistance = require("../utils/distance");

// Add School
exports.addSchool = (req, res) => {
    const { name, address, latitude, longitude } = req.body;

    if (name == null || address == null || latitude == null || longitude == null) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ success: false, message: "Invalid coordinates" });
    }

    const query = "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

    db.query(query, [name, address, latitude, longitude], (err, result) => {
        if (err) return res.status(500).json({ success: false, error: err });

        res.status(201).json({
            success: true,
            message: "School added successfully",
            id: result.insertId,
        });
    });
};

// List Schools
exports.listSchools = (req, res) => {
    const { latitude, longitude } = req.query;

    if (latitude == null || longitude == null) {
        return res.status(400).json({ success: false, message: "User location required" });
    }

    if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ success: false, message: "Invalid coordinates" });
    }

    db.query("SELECT * FROM schools", (err, results) => {
        if (err) return res.status(500).json({ success: false, error: err });

        const sortedSchools = results.map((school) => {
            const distance = getDistance(
                parseFloat(latitude),
                parseFloat(longitude),
                school.latitude,
                school.longitude
            );

            return { ...school, distance: distance.toFixed(2) };
        });

        sortedSchools.sort((a, b) => a.distance - b.distance);

        res.json({
            success: true,
            count: sortedSchools.length,
            data: sortedSchools,
        });
    });
};