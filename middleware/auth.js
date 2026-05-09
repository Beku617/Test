import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "hackathon_secret_2024";

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: "8h" });
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

export function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "Нэвтрэх шаардлагатай" });
  try {
    req.user = verifyToken(header.slice(7));
    next();
  } catch {
    res.status(401).json({ error: "Token хүчингүй" });
  }
}

export function superAdminOnly(req, res, next) {
  if (req.user?.role !== "super_admin") return res.status(403).json({ error: "Зөвхөн Super Admin" });
  next();
}