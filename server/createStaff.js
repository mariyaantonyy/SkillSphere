
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Staff = require("./models/Staff");

const createStaff = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const staffMembers = [
            {
                name: process.env.HOD_NAME,
                email: process.env.HOD_EMAIL,
                password: process.env.HOD_PASSWORD,
                role: "hod",
                programme: null
            },
            {
                name: process.env.COORDINATOR_NAME,
                email: process.env.COORDINATOR_EMAIL,
                password: process.env.COORDINATOR_PASSWORD,
                role: "coordinator",
                programme: "Cybersecurity"
            },
            {
                name: process.env.COORDINATOR_2_NAME,
                email: process.env.COORDINATOR_2_EMAIL,
                password: process.env.COORDINATOR_2_PASSWORD,
                role: "coordinator",
                programme: "AI/ML"
            }
        ];

        for (const member of staffMembers) {
            if (!member.name || !member.email || !member.password) {
                throw new Error(
                    `Missing environment details for ${member.role}`
                );
            }

            const existing = await Staff.findOne({
                email: member.email
            });

            if (existing) {
                existing.name = member.name;
                existing.role = member.role;
                existing.programme = member.programme;
                await existing.save();

                console.log(`${member.role} account updated successfully`);
                continue;
            }

            const hashedPassword = await bcrypt.hash(
                member.password,
                10
            );

            await Staff.create({
                ...member,
                password: hashedPassword
            });

            console.log(`${member.role} account created successfully`);
        }

        console.log("All staff accounts processed successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createStaff();
