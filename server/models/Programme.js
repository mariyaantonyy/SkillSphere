
const mongoose = require("mongoose");

const programmeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            enum: ["Cybersecurity", "AI/ML"]
        },

        description: {
            type: String,
            required: true
        },

        coordinator: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Staff",
            default: null
        },

        totalStudents: {
            type: Number,
            default: 0
        },
        modules: [
    {
        title: {
            type: String,
            required: true
        },
        completedStudents: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student"
        }]
    }
],

        status: {
            type: String,
            enum: ["Active", "Completed"],
            default: "Active"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Programme", programmeSchema);
