import express from "express";
import { departments, statusSteps } from "../config/staticData.mjs";
import { requireAuth, requireDepartment, requireStudent, requireSuperAdmin } from "../middleware/auth.mjs";
import { Complaint } from "../models/Complaint.mjs";
import { getCategory, inferPriority, moderateText, routeComplaint, statusMeta } from "../utils/complaints.mjs";

export const complaintRouter = express.Router();

complaintRouter.get("/", requireAuth, async (req, res, next) => {
  try {
    const query = {};

    if (req.user.type === "department" && req.user.role !== "superadmin") {
      query.department = req.user.department;
    }

    const complaints = await Complaint.find(query).sort({ createdAt: -1 });
    return res.json({ complaints });
  } catch (error) {
    return next(error);
  }
});

complaintRouter.post("/", requireAuth, requireStudent, async (req, res, next) => {
  try {
    const title = String(req.body.title || "").trim();
    const description = String(req.body.description || "").trim();
    const hostel = String(req.body.hostel || "").trim();
    const requestedDepartment = String(req.body.department || "").trim();
    const flags = moderateText(`${title} ${description}`);

    if (!title || !description || !hostel) {
      return res.status(400).json({ message: "Title, description, and hostel are required." });
    }

    if (requestedDepartment && !departments[requestedDepartment]) {
      return res.status(400).json({ message: "Invalid category." });
    }

    if (flags.length > 0) {
      return res.status(400).json({ message: "Complaint contains blocked words.", flags });
    }

    const department = requestedDepartment || routeComplaint(`${title} ${description}`);
    const priority = inferPriority(`${title} ${description}`);
    const complaint = await Complaint.create({
      title,
      description,
      hostel,
      studentId: req.user.studentId,
      department,
      status: department === "administration" ? "Open" : "Assigned",
      priority,
      category: getCategory(department),
      eta: priority === "Urgent" ? "Needs same-day attention" : "Queued for department review",
      departmentNote: "New complaint received. Department response will appear here.",
      votedBy: [req.user.studentId]
    });

    return res.status(201).json({ complaint });
  } catch (error) {
    return next(error);
  }
});

complaintRouter.post("/:id/upvote", requireAuth, requireStudent, async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found." });
    }

    if (complaint.votedBy.includes(req.user.studentId)) {
      complaint.votedBy = complaint.votedBy.filter((studentId) => studentId !== req.user.studentId);
    } else {
      complaint.votedBy.push(req.user.studentId);
    }

    await complaint.save();
    return res.json({ complaint });
  } catch (error) {
    return next(error);
  }
});

complaintRouter.patch("/:id/status", requireAuth, async (req, res, next) => {
  try {
    const status = String(req.body.status || "").trim();

    if (!statusSteps.includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found." });
    }

    const isDepartmentAdmin = req.user.type === "department";
    const isSameDepartment = req.user.department === complaint.department;
    const isOwnerResolving = req.user.type === "student" && req.user.studentId === complaint.studentId && status === "Resolved";

    if (!isOwnerResolving && (!isDepartmentAdmin || (req.user.role !== "superadmin" && !isSameDepartment))) {
      return res.status(403).json({ message: "You cannot update this complaint." });
    }

    complaint.status = status;
    const meta = statusMeta(status);
    complaint.eta = meta.eta;
    complaint.departmentNote =
      req.user.role === "superadmin" ? `${meta.departmentNote} Updated by superadmin.` : meta.departmentNote;
    await complaint.save();

    return res.json({ complaint });
  } catch (error) {
    return next(error);
  }
});

complaintRouter.delete("/:id", requireAuth, requireDepartment, requireSuperAdmin, async (req, res, next) => {
  try {
    const deleted = await Complaint.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Complaint not found." });
    }

    return res.json({ message: "Complaint deleted." });
  } catch (error) {
    return next(error);
  }
});
