
const mongoose = require("mongoose");

const evaluationSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        programme: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Programme",
            required: true
        },

        assessmentName: {
            type: String,
            required: true
        },

        marksObtained: {
            type: Number,
            required: true,
            min: 0
        },

        totalMarks: {
            type: Number,
            required: true,
            min: 1
        },

        remarks: {
            type: String,
            default: ""
        },

        evaluatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Staff",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Evaluation", evaluationSchema);
