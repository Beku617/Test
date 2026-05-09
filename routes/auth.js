import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models.js";
import { signToken, auth } from "../middleware/auth.js";

const router = Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Имэйл болон нууц үг шаардлагатай" });

    const user = await User.findOne({ email: email.trim() });
    if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
      return res.status(401).json({ error: "Имэйл эсвэл нууц үг буруу байна." });
    }
    if (!user.active) return res.status(403).json({ error: "Тань эрх хаагдсан байна" });

    const token = signToken({ id: user._id, email: user.email, role: user.role, name: user.name });
    const { passwordHash: _, ...safe } = user.toObject();
    res.json({ token, user: safe });
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// GET /api/auth/me
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash");
    if (!user) return res.status(404).json({ error: "Хэрэглэгч олдсонгүй" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

export default router;
