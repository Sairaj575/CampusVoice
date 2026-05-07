import mongoose from "mongoose";

const departmentUserSchema = new mongoose.Schema(
  {
    department: {
      type: String,
      required: true,
      enum: ["electrical", "network", "maintenance", "administration"]
    },
    departmentId: { type: String, required: true, unique: true, trim: true, uppercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["department", "superadmin"], default: "department" },
    name: { type: String, default: "" }
  },
  { timestamps: true }
);

export const DepartmentUser = mongoose.model("DepartmentUser", departmentUserSchema);
