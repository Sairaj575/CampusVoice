import jwt from "jsonwebtoken";

export function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!token) {
    return res.status(401).json({ message: "Login required." });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ message: "Session expired. Please login again." });
  }
}

export function requireStudent(req, res, next) {
  if (req.user?.type !== "student") {
    return res.status(403).json({ message: "Student access required." });
  }

  return next();
}

export function requireDepartment(req, res, next) {
  if (req.user?.type !== "department") {
    return res.status(403).json({ message: "Department access required." });
  }

  return next();
}

export function requireSuperAdmin(req, res, next) {
  if (req.user?.role !== "superadmin") {
    return res.status(403).json({ message: "Superadmin access required." });
  }

  return next();
}
