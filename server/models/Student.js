
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        password: {
            type: String,
            required: true
        },

        registerNumber: {
            type: String,
            required: true,
            unique: true
        },

        department: {
            type: String,
            required: true
        },

        programme: {
            type: String,
            enum: ["Cybersecurity", "AI/ML"],
            default: null
        },

        role: {
            type: String,
            default: "student"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Student", studentSchema);
