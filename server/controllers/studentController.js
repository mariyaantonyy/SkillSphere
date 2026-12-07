
const Student = require("../models/Student");
const Programme = require("../models/Programme");
const Attendance = require("../models/Attendance");
const Evaluation = require("../models/Evaluation");
const Feedback = require("../models/Feedback");


// Register a student for a programme
const registerProgramme = async (req, res) => {
    try {
        const { programme } = req.body;

        // Check whether programme is provided
        if (!programme) {
            return res.status(400).json({
                message: "Please select a programme"
            });
        }

        // Find the student using the logged-in user's ID
        const student = await Student.findById(req.user.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Check whether student has already selected a programme
        if (student.programme) {
            return res.status(400).json({
                message: "You have already registered for a programme"
            });
        }

        // Check whether selected programme exists
        const selectedProgramme = await Programme.findOne({
            name: programme
        });

        if (!selectedProgramme) {
            return res.status(404).json({
                message: "Programme not found"
            });
        }

        // Save programme selection
        student.programme = programme;
        await student.save();

        // Update programme student count
        selectedProgramme.totalStudents += 1;
        await selectedProgramme.save();

        res.status(200).json({
            message: "Programme registration successful",
            programme: student.programme
        });

    } catch (error) {
        res.status(500).json({
            message: "Programme registration failed",
            error: error.message
        });
    }
};

// View student's programme details
const getMyProgramme = async (req, res) => {
    try {
        const student = await Student.findById(req.user.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (!student.programme) {
            return res.status(404).json({
                message: "You have not registered for any programme"
            });
        }

        const programme = await Programme.findOne({
            name: student.programme
        });

        res.status(200).json({
            message: "Programme details fetched successfully",
            student: student.name,
            programme
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch programme details",
            error: error.message
        });
    }
};

const getMyAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({
            student: req.user.id
        })
        .populate("programme", "name")
        .sort({ date: -1 });

        const totalClasses = attendance.length;

        const presentClasses = attendance.filter(
            record => record.status === "Present"
        ).length;

        const attendancePercentage = totalClasses === 0
            ? 0
            : ((presentClasses / totalClasses) * 100).toFixed(2);

        res.status(200).json({
            message: "Attendance fetched successfully",
            totalClasses,
            presentClasses,
            attendancePercentage,
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch attendance",
            error: error.message
        });
    }
};

const getMyEvaluation = async (req, res) => {
    try {
        const evaluations = await Evaluation.find({
            student: req.user.id
        })
        .populate("programme", "name")
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Evaluation details fetched successfully",
            totalEvaluations: evaluations.length,
            evaluations
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch evaluation details",
            error: error.message
        });
    }
};
// Submit programme feedback
const submitFeedback = async (req, res) => {
    try {
        const { rating, comments, location } = req.body;

        if (!rating || !comments || !location) {
            return res.status(400).json({
                message: "Rating, comments and location are required"
            });
        }

        if (!Number.isInteger(Number(rating)) ||
            Number(rating) < 1 ||
            Number(rating) > 5) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }

        const student = await Student.findById(req.user.id);

        if (!student || !student.programme) {
            return res.status(400).json({
                message: "Please register for a programme before submitting feedback"
            });
        }

        const selectedProgramme = await Programme.findOne({
            name: student.programme
        });

        if (!selectedProgramme) {
            return res.status(404).json({
                message: "Programme not found"
            });
        }

        const feedback = await Feedback.create({
            student: student._id,
            programme: selectedProgramme._id,
            rating: Number(rating),
            comments,
            location
        });

        res.status(201).json({
            message: "Feedback submitted successfully",
            feedback
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit feedback",
            error: error.message
        });
    }
};
// Get student's training progress
const getMyProgress = async (req, res) => {
    try {
        const student = await Student.findById(req.user.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (!student.programme) {
            return res.status(400).json({
                message: "You are not registered for a programme"
            });
        }

        const programme = await Programme.findOne({
            name: student.programme
        });

        if (!programme) {
            return res.status(404).json({
                message: "Programme not found"
            });
        }

        const totalModules = programme.modules.length;

        const completedModules = programme.modules.filter(module =>
            module.completedStudents.some(
                id => id.toString() === student._id.toString()
            )
        ).length;

        const remainingModules = totalModules - completedModules;

        const progress = totalModules > 0
            ? Math.round((completedModules / totalModules) * 100)
            : 0;

        res.status(200).json({
            message: "Training progress fetched successfully",
            totalModules,
            completedModules,
            remainingModules,
            progress
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch training progress",
            error: error.message
        });
    }
};


module.exports = {
    registerProgramme,
    getMyProgramme,
    getMyAttendance,
    getMyEvaluation,
    submitFeedback,
    getMyProgress
};

