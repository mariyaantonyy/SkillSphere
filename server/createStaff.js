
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
                role: "hod"
            },
            {
                name: process.env.COORDINATOR_NAME,
                email: process.env.COORDINATOR_EMAIL,
                password: process.env.COORDINATOR_PASSWORD,
                role: "coordinator"
            }
        ];

        for (const member of staffMembers) {
            const existing = await Staff.findOne({
                email: member.email
            });
if (existing) {
    const hashedPassword = await bcrypt.hash(
        member.password,
        10
    );

    existing.password = hashedPassword;
    await existing.save();

    console.log(`${member.role} password updated successfully`);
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

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createStaff();
