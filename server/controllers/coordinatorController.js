
const Student = require("../models/Student");
const Programme = require("../models/Programme");
const Attendance = require("../models/Attendance");
const Staff = require("../models/Staff");
const Evaluation = require("../models/Evaluation");
const Feedback = require("../models/Feedback");
// View students registered for a programme

const getStudentsByProgramme = async (req, res) => {
    try {
        const { programme } = req.params;
        if (req.user.programme !== programme) {
    return res.status(403).json({
        message: "You are not authorized to access this programme"
    });
}

        const selectedProgramme = await Programme.findOne({
            name: programme
        });

        if (!selectedProgramme) {
            return res.status(404).json({
                message: "Programme not found"
            });
        }

        const students = await Student.find({
            programme: programme
        }).select("-password");

        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);
        const tomorrowStart = new Date(todayStart);
        tomorrowStart.setDate(tomorrowStart.getDate() + 1);

        const [todayAttendance, evaluatedStudentIds] = await Promise.all([
            Attendance.find({
                programme: selectedProgramme._id,
                date: { $gte: todayStart, $lt: tomorrowStart }
            }).select("status"),
            Evaluation.distinct("student", { programme: selectedProgramme._id })
        ]);

        const presentToday = todayAttendance.filter(
            (record) => record.status === "Present"
        ).length;

        res.status(200).json({
            message: "Students fetched successfully",
            programme: programme,
            programmeStatus: selectedProgramme.status,
            totalStudents: students.length,
            presentToday,
            attendanceRate: students.length
                ? Number(((presentToday / students.length) * 100).toFixed(1))
                : 0,
            pendingEvaluations: Math.max(students.length - evaluatedStudentIds.length, 0),
            students,
            modules: selectedProgramme.modules
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch students",
            error: error.message
        });
    }
};


const getProgrammeFeedback = async (req, res) => {
    try {
        const programme = await Programme.findOne({ name: req.user.programme });
        if (!programme) {
            return res.status(404).json({ message: "Programme not found" });
        }

        const feedback = await Feedback.find({ programme: programme._id })
            .populate("student", "name registerNumber")
            .sort({ createdAt: -1 });

        res.status(200).json({ feedback });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch programme feedback",
            error: error.message
        });
    }
};
// Mark student attendance
const markAttendance = async (req, res) => {
    try {
        const { studentId, status, date } = req.body;

        if (!studentId || !status) {
            return res.status(400).json({
                message: "Student ID and attendance status are required"
            });
        }

        if (!["Present", "Absent"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Present or Absent"
            });
        }

        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (!student.programme) {
            return res.status(400).json({
                message: "Student is not registered for a programme"
            });
        }
        if (student.programme !== req.user.programme) {
    return res.status(403).json({
        message: "You are not authorized to manage this student's attendance"
    });
}

        const programme = await Programme.findOne({
            name: student.programme
        });

        const attendanceDate = date ? new Date(date) : new Date();
        const startOfDay = new Date(attendanceDate);
startOfDay.setHours(0, 0, 0, 0);

const endOfDay = new Date(attendanceDate);
endOfDay.setHours(23, 59, 59, 999);

const existingAttendance = await Attendance.findOne({
    student: student._id,
    date: {
        $gte: startOfDay,
        $lte: endOfDay
    }
});

if (existingAttendance) {
    return res.status(400).json({
        message: "Attendance already marked for this student today"
    });
}

        if (Number.isNaN(attendanceDate.getTime())) {
            return res.status(400).json({
                message: "Invalid attendance date"
            });
        }

        const attendance = await Attendance.create({
            student: student._id,
            programme: programme._id,
            date: attendanceDate,
            status,
            markedBy: req.user.id
        });

        res.status(201).json({
            message: "Attendance marked successfully",
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to mark attendance",
            error: error.message
        });
    }
};
// Add student evaluation marks
const addEvaluation = async (req, res) => {
    try {
        const {
            studentId,
            assessmentName,
            marksObtained,
            totalMarks,
            remarks
        } = req.body;

        // Check required fields
        if (
            !studentId ||
            !assessmentName ||
            marksObtained === undefined ||
            totalMarks === undefined
        ) {
            return res.status(400).json({
                message: "Please provide all required evaluation details"
            });
        }

        // Validate marks
        if (
            !Number.isFinite(Number(marksObtained)) ||
            !Number.isFinite(Number(totalMarks)) ||
            Number(marksObtained) < 0 ||
            Number(totalMarks) <= 0 ||
            Number(marksObtained) > Number(totalMarks)
        ) {
            return res.status(400).json({
                message: "Invalid marks. Please check the marks obtained and total marks."
            });
        }

        // Find student
        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (!student.programme) {
            return res.status(400).json({
                message: "Student is not registered for a programme"
            });
        }
        if (student.programme !== req.user.programme) {
    return res.status(403).json({
        message: "You are not authorized to evaluate this student"
    });
}

        // Find programme
        const programme = await Programme.findOne({
            name: student.programme
        });

        if (!programme) {
            return res.status(404).json({
                message: "Programme not found"
            });
        }

        // Save evaluation
        const evaluation = await Evaluation.create({
            student: student._id,
            programme: programme._id,
            assessmentName,
            marksObtained: Number(marksObtained),
            totalMarks: Number(totalMarks),
            remarks,
            evaluatedBy: req.user.id
        });

        res.status(201).json({
            message: "Evaluation added successfully",
            evaluation
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add evaluation",
            error: error.message
        });
    }
};
// Mark a training module as completed for a student
const markModuleComplete = async (req, res) => {
    try {
        const { studentId, moduleTitle } = req.body;

        if (!studentId || !moduleTitle) {
            return res.status(400).json({
                message: "Student ID and module title are required"
            });
        }

        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        if (!student.programme) {
            return res.status(400).json({
                message: "Student is not registered for a programme"
            });
        }
        
if (student.programme !== req.user.programme) {
    return res.status(403).json({
        message: "You are not authorized to complete modules for this student"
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

        const module = programme.modules.find(
            item => item.title === moduleTitle
        );

        if (!module) {
            return res.status(404).json({
                message: "Training module not found"
            });
        }

        const alreadyCompleted = module.completedStudents.some(
            id => id.toString() === student._id.toString()
        );

        if (alreadyCompleted) {
            return res.status(400).json({
                message: "This module is already completed for this student"
            });
        }

        module.completedStudents.push(student._id);

        await programme.save();

        const completedModules = programme.modules.filter(item =>
            item.completedStudents.some(
                id => id.toString() === student._id.toString()
            )
        ).length;

        const totalModules = programme.modules.length;

        const progress = totalModules > 0
            ? Math.round((completedModules / totalModules) * 100)
            : 0;

        res.status(200).json({
            message: "Training module completed successfully",
            student: student.name,
            completedModules,
            totalModules,
            progress
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to complete training module",
            error: error.message
        });
    }
};

module.exports = {
    getStudentsByProgramme,
    getProgrammeFeedback,
    markAttendance,
    addEvaluation,
    markModuleComplete
};