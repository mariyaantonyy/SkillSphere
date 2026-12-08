
const Student = require("../models/Student");
const Staff = require("../models/Staff");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Student Registration
const registerStudent = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            registerNumber,
            department
        } = req.body;

        // Check required fields
        if (!name || !email || !password || !registerNumber || !department) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        // Check if student already exists
        const existingStudent = await Student.findOne({
            $or: [{ email }, { registerNumber }]
        });

        if (existingStudent) {
            return res.status(400).json({
                message: "Student already registered"
            });
        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create student
        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            registerNumber,
            department
        });

        res.status(201).json({
            message: "Student registered successfully",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                registerNumber: student.registerNumber,
                role: student.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};

// User Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        // Find user in Student collection
        let user = await Student.findOne({
            email: email.toLowerCase()
        });

        // If not found, check Staff collection
        if (!user) {
            user = await Staff.findOne({
                email: email.toLowerCase()
            });
        }

        // Check if user exists
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
       const token = jwt.sign(
    {
        id: user._id,
        role: user.role,
        programme: user.role === "coordinator"
            ? user.programme
            : null
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
);

        res.status(200).json({
            message: "Login successful",
            token,
           user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    programme: user.programme || null
}
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};


module.exports = {
    registerStudent,
     loginUser
};
