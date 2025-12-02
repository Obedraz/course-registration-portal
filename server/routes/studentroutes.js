const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

// @route   POST /api/students
// @desc    Register a new student with selected courses
router.post("/", async (req, res) => {
  try {
    const { usn, name, department, semester, email, phone, courses } = req.body;

    if (!usn || !name || !department || !semester || !email || !phone || !courses) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // optional: avoid duplicate registration for same USN & semester
    const existing = await Student.findOne({ usn, semester });
    if (existing) {
      return res
        .status(409)
        .json({ message: "Student already registered for this semester" });
    }

    const student = await Student.create({
      usn,
      name,
      department,
      semester,
      email,
      phone,
      courses,
    });

    res.status(201).json(student);
  } catch (error) {
    console.error("Error creating registration:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/students
// @desc    Get all registrations
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    console.error("Error fetching registrations:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/students/by-course/:course
// @desc    Get registrations filtered by a course
router.get("/by-course/:course", async (req, res) => {
  try {
    const course = req.params.course;
    const students = await Student.find({ courses: course }).sort({
      createdAt: -1,
    });
    res.json(students);
  } catch (error) {
    console.error("Error fetching by course:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
