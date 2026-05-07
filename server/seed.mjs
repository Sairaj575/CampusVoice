import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDb } from "./config/db.mjs";
import { demoDepartmentUsers, demoStudents } from "./config/staticData.mjs";
import { DepartmentUser } from "./models/DepartmentUser.mjs";
import { Student } from "./models/Student.mjs";

dotenv.config();

await connectDb();

for (const student of demoStudents) {
  const passwordHash = await bcrypt.hash(student.password, 10);
  await Student.findOneAndUpdate(
    { studentId: student.studentId },
    { studentId: student.studentId, email: student.email, passwordHash },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}

for (const user of demoDepartmentUsers) {
  const passwordHash = await bcrypt.hash(user.password, 10);
  await DepartmentUser.findOneAndUpdate(
    { departmentId: user.departmentId },
    {
      department: user.department,
      departmentId: user.departmentId,
      passwordHash,
      role: user.role || "department",
      name: user.name || ""
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}

console.log("Seed complete");
await mongoose.disconnect();
