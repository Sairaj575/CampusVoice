import bcrypt from "bcryptjs";
import express from "express";
import { DepartmentUser } from "../models/DepartmentUser.mjs";
import { Student } from "../models/Student.mjs";
import { signToken } from "../middleware/auth.mjs";

export const authRouter = express.Router();

authRouter.post("/student/register", async (req, res, next) => {
  try {
    const studentId = String(req.body.studentId || "").trim().toUpperCase();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "").trim();

    if (!/^[A-Z0-9-]{4,16}$/.test(studentId)) {
      return res.status(400).json({ message: "Enter a valid student ID, for example STU-22041." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Enter a valid email ID." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const existingStudent = await Student.findOne({ $or: [{ studentId }, { email }] });
    if (existingStudent) {
      return res.status(409).json({ message: "This student ID or email is already registered." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const student = await Student.create({ studentId, email, passwordHash });
    const token = signToken({ type: "student", studentId: student.studentId });

    return res.status(201).json({
      token,
      user: { type: "student", studentId: student.studentId, email: student.email }
    });
  } catch (error) {
    return next(error);
  }
});

authRouter.post("/student/login", async (req, res, next) => {
  try {
    const identifier = String(req.body.identifier || "").trim().toLowerCase();
    const password = String(req.body.password || "").trim();

    const student = await Student.findOne({
      $or: [{ studentId: identifier.toUpperCase() }, { email: identifier }]
    });

    if (!student) {
      return res.status(404).json({ message: "Student is not registered. Please register first." });
    }

    if (!(await bcrypt.compare(password, student.passwordHash))) {
      return res.status(401).json({ message: "Password is incorrect." });
    }

    const token = signToken({ type: "student", studentId: student.studentId });

    return res.json({
      token,
      user: { type: "student", studentId: student.studentId, email: student.email }
    });
  } catch (error) {
    return next(error);
  }
});

authRouter.post("/department/login", async (req, res, next) => {
  try {
    const departmentId = String(req.body.department || "").trim().toUpperCase();
    const password = String(req.body.password || "").trim();
    const departmentUser = await DepartmentUser.findOne({ departmentId });

    if (!departmentUser || !(await bcrypt.compare(password, departmentUser.passwordHash))) {
      return res.status(401).json({ message: "Department ID or password is incorrect." });
    }

    const token = signToken({
      type: "department",
      department: departmentUser.department,
      departmentId: departmentUser.departmentId,
      role: departmentUser.role
    });

    return res.json({
      token,
      user: {
        type: "department",
        department: departmentUser.department,
        departmentId: departmentUser.departmentId,
        role: departmentUser.role,
        name: departmentUser.name
      }
    });
  } catch (error) {
    return next(error);
  }
});
