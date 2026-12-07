
const express = require("express");
const router = express.Router();
const {
    getStudentsByProgramme,
    markAttendance,
    addEvaluation,
    markModuleComplete
} = require("../controllers/coordinatorController");


const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

// View students registered for a programme
router.get(
    "/students/:programme",
    protect,
    allowRoles("coordinator"),
    getStudentsByProgramme
);
// Mark student attendance
router.post(
    "/attendance",
    protect,
    allowRoles("coordinator"),
    markAttendance
);
// Add student evaluation marks
router.post(
    "/evaluation",
    protect,
    allowRoles("coordinator"),
    addEvaluation
);
router.post(
    "/complete-module",
    protect,
    allowRoles("coordinator"),
    markModuleComplete
);
module.exports = router;
