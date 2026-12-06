
const express = require("express");
const router = express.Router();

const {
    registerProgramme,
    getMyProgramme,
    getMyAttendance,
    getMyEvaluation
} = require("../controllers/studentController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

// Student programme registration
router.post(
    "/register-programme",
    protect,
    allowRoles("student"),
    registerProgramme
);

// View student's programme details
router.get(
    "/my-programme",
    protect,
    allowRoles("student"),
    getMyProgramme
);

// View student's attendance
router.get(
    "/my-attendance",
    protect,
    allowRoles("student"),
    getMyAttendance
);
// View student's evaluation marks
router.get(
    "/my-evaluation",
    protect,
    allowRoles("student"),
    getMyEvaluation
);


module.exports = router;
