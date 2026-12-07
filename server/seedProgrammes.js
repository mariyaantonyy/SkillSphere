
require("dotenv").config();

const mongoose = require("mongoose");
const Programme = require("./models/Programme");

const seedProgrammes = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

       const programmes = [
    {
        name: "Cybersecurity",
        description: "Training in cybersecurity fundamentals, network security and ethical hacking.",
        modules: [
            { title: "Introduction to Cybersecurity" },
            { title: "Computer and Network Security" },
            { title: "Ethical Hacking Fundamentals" },
            { title: "Web Application Security" },
            { title: "Cybersecurity Assessment" }
        ]
    },
    {
        name: "AI/ML",
        description: "Training in artificial intelligence, machine learning and data analytics.",
        modules: [
            { title: "Introduction to Artificial Intelligence" },
            { title: "Python for Machine Learning" },
            { title: "Data Preprocessing and Analysis" },
            { title: "Machine Learning Algorithms" },
            { title: "AI/ML Project and Assessment" }
        ]
    }
];

        for (const programme of programmes) {
          await Programme.findOneAndUpdate(
    { name: programme.name },
    {
        $setOnInsert: {
            name: programme.name,
            description: programme.description
        },
        $set: {
            modules: programme.modules
        }
    },
    { upsert: true, returnDocument: "after" }
);
        }

        console.log("Programmes created successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedProgrammes();
