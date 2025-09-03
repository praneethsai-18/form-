// server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to local MongoDB (for Compass)
mongoose.connect("mongodb://127.0.0.1:27017/surveyDB")

.then(() => console.log("Connected to MongoDB (Local / Compass)"))
.catch(err => console.error("MongoDB connection error:", err));

// Survey schema
const surveySchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    college: String,
    recommend: String,
    teaching: String,
    library: String,
    course_registration: String,
    faculty_support: String,
    hostel: String,
    another_course: String,
    friends_benefit: String,
    overall_experience: String,
    extracurricular: [String],
    feedback: String
});

const Survey = mongoose.model("Survey", surveySchema);

// Route to handle form submission
app.post("/submit", async (req, res) => {
    try {
        const newSurvey = new Survey(req.body);
        await newSurvey.save();
        res.json({ message: "Survey submitted successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error submitting survey." });
    }
});

// Start server
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
