const express = require("express");
const router = express.Router();

const {
    getAllProgrammes,
    getAllStudents,
    getProgrammeAttendance,
    getProgrammeEvaluations,
    getProgrammeReports,
    getAllFeedback
} = require("../controllers/hodController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

// View all programmes
router.get(
    "/programmes",
    protect,
    allowRoles("hod"),
    getAllProgrammes
);
// View all registered students
router.get(
    "/students",
    protect,
    allowRoles("hod"),
    getAllStudents
);
// View programme-wise attendance
router.get(
    "/attendance/:programme",
    protect,
    allowRoles("hod"),
    getProgrammeAttendance
);
// View programme-wise evaluation results
router.get(
    "/evaluations/:programme",
    protect,
    allowRoles("hod"),
    getProgrammeEvaluations
);
// Generate programme-wise reports
router.get(
    "/reports",
    protect,
    allowRoles("hod"),
    getProgrammeReports
);
// View all student feedback
router.get(
    "/feedback",
    protect,
    allowRoles("hod"),
    getAllFeedback
);

module.exports = router;