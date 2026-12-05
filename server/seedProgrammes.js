
require("dotenv").config();

const mongoose = require("mongoose");
const Programme = require("./models/Programme");

const seedProgrammes = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const programmes = [
            {
                name: "Cybersecurity",
                description: "Training in cybersecurity fundamentals, network security and ethical hacking."
            },
            {
                name: "AI/ML",
                description: "Training in artificial intelligence, machine learning and data analytics."
            }
        ];

        for (const programme of programmes) {
            await Programme.findOneAndUpdate(
                { name: programme.name },
                { $setOnInsert: programme },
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
