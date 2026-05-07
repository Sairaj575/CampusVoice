import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    hostel: { type: String, required: true, trim: true, maxlength: 80 },
    studentId: { type: String, required: true, trim: true, uppercase: true },
    department: {
      type: String,
      required: true,
      enum: ["electrical", "network", "maintenance", "administration"]
    },
    status: { type: String, enum: ["Open", "Assigned", "In Review", "Resolved"], default: "Open" },
    priority: { type: String, enum: ["Low", "Medium", "High", "Urgent"], default: "Medium" },
    category: { type: String, required: true },
    eta: { type: String, required: true },
    departmentNote: { type: String, required: true },
    votedBy: [{ type: String, trim: true, uppercase: true }]
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

complaintSchema.virtual("votes").get(function votes() {
  return this.votedBy.length;
});

export const Complaint = mongoose.model("Complaint", complaintSchema);
