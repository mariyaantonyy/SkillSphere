const Programme = require("../models/Programme");
const Student = require("../models/Student");
const Attendance = require("../models/Attendance");
const Evaluation = require("../models/Evaluation");
const Feedback = require("../models/Feedback");
// View all programmes
const getAllProgrammes = async (req, res) => {
    try {
        const programmes = await Programme.find();

        res.status(200).json({
            message: "Programmes fetched successfully",
            totalProgrammes: programmes.length,
            programmes
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch programmes",
            error: error.message
        });
    }
};
// View all registered students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find({
            programme: { $ne: null }
        }).select("-password");

        res.status(200).json({
            message: "Students fetched successfully",
            totalStudents: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch students",
            error: error.message
        });
    }
};
// View programme-wise attendance
const getProgrammeAttendance = async (req, res) => {
    try {
        const { programme } = req.params;

        const selectedProgramme = await Programme.findOne({
            name: programme
        });

        if (!selectedProgramme) {
            return res.status(404).json({
                message: "Programme not found"
            });
        }

        const attendanceRecords = await Attendance.find({
            programme: selectedProgramme._id
        });

        const totalAttendance = attendanceRecords.length;

        const presentCount = attendanceRecords.filter(
            record => record.status === "Present"
        ).length;

        const absentCount = attendanceRecords.filter(
            record => record.status === "Absent"
        ).length;

        const attendancePercentage = totalAttendance === 0
            ? 0
            : Number(((presentCount / totalAttendance) * 100).toFixed(2));

        res.status(200).json({
            message: "Programme attendance fetched successfully",
            programme: programme,
            totalAttendance,
            presentCount,
            absentCount,
            attendancePercentage
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch attendance",
            error: error.message
        });
    }
};
// View programme-wise evaluation results
const getProgrammeEvaluations = async (req, res) => {
    try {
        const { programme } = req.params;

        const selectedProgramme = await Programme.findOne({
            name: programme
        });

        if (!selectedProgramme) {
            return res.status(404).json({
                message: "Programme not found"
            });
        }

        const evaluations = await Evaluation.find({
            programme: selectedProgramme._id
        })
            .populate("student", "name email registerNumber")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Programme evaluations fetched successfully",
            programme: programme,
            totalEvaluations: evaluations.length,
            evaluations
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch evaluations",
            error: error.message
        });
    }
};
// Generate programme-wise reports
const getProgrammeReports = async (req, res) => {
    try {
        const programmes = await Programme.find();

        const reports = await Promise.all(
            programmes.map(async (programme) => {

                const students = await Student.find({
                    programme: programme.name
                });

                const attendance = await Attendance.find({
                    programme: programme._id
                });

                const evaluations = await Evaluation.find({
                    programme: programme._id
                });

                const totalAttendance = attendance.length;

                const presentCount = attendance.filter(
                    record => record.status === "Present"
                ).length;

                const absentCount = attendance.filter(
                    record => record.status === "Absent"
                ).length;

                const attendancePercentage = totalAttendance === 0
                    ? 0
                    : Number(((presentCount / totalAttendance) * 100).toFixed(2));

                const averageEvaluationPercentage = evaluations.length === 0
                    ? 0
                    : (
                        evaluations.reduce(
                            (sum, item) =>
                                sum + (item.marksObtained / item.totalMarks) * 100,
                            0
                        ) / evaluations.length
                    ).toFixed(2);

                return {
                    programme: programme.name,
                    totalStudents: students.length,
                    totalAttendance,
                    presentCount,
                    absentCount,
                    attendancePercentage,
                    totalEvaluations: evaluations.length,
                    averageEvaluationPercentage
                };
            })
        );

        res.status(200).json({
            message: "Programme reports generated successfully",
            totalProgrammes: reports.length,
            reports
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to generate reports",
            error: error.message
        });
    }
};
// View all student feedback
const getAllFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find()
            .populate("student", "name email registerNumber")
            .populate("programme", "name")
            .sort({ createdAt: -1 });

        const totalFeedback = feedback.length;

        const averageRating = totalFeedback === 0
            ? 0
            : (
                feedback.reduce(
                    (sum, item) => sum + item.rating,
                    0
                ) / totalFeedback
            ).toFixed(2);

        res.status(200).json({
            message: "Feedback fetched successfully",
            totalFeedback,
            averageRating,
            feedback
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch feedback",
            error: error.message
        });
    }
};
module.exports = {
    getAllProgrammes,
     getAllStudents,
     getProgrammeAttendance,
     getProgrammeEvaluations,
     getProgrammeReports,
     getAllFeedback
};