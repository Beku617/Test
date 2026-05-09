import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models.js";
import { auth, superAdminOnly } from "../middleware/auth.js";

const router = Router();

// GET /api/users  ?role=&search=&active=
router.get("/", auth, superAdminOnly, async (req, res) => {
  try {
    const { role, search, active } = req.query;
    const filter = {};

    if (role && role !== "all") filter.role = role;
    if (active !== undefined) filter.active = active === "true";
    if (search) {
      filter.$or = [
        { name:  { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const users = await User.find(filter).select("-passwordHash").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// GET /api/users/:id
router.get("/:id", auth, superAdminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-passwordHash");
    if (!user) return res.status(404).json({ error: "Хэрэглэгч олдсонгүй" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// POST /api/users
router.post("/", auth, superAdminOnly, async (req, res) => {
  try {
    const { name, email, password, role, district, active } = req.body;
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ error: "Нэр, имэйл, нууц үг шаардлагатай" });
    }
    const exists = await User.findOne({ email: email.trim() });
    if (exists) return res.status(409).json({ error: "Энэ имэйл аль хэдийн бүртгэлтэй байна" });

    const user = await User.create({
      name: name.trim(),
      email: email.trim(),
      passwordHash: bcrypt.hashSync(password, 8),
      role: role || "citizen",
      district: district || "СХД",
      active: active !== false,
    });
    const { passwordHash: _, ...safe } = user.toObject();
    res.status(201).json(safe);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// PUT /api/users/:id
router.put("/:id", auth, superAdminOnly, async (req, res) => {
  try {
    const { name, email, password, role, district, active } = req.body;
    const update = {};
    if (name !== undefined)     update.name = name.trim();
    if (email !== undefined)    update.email = email.trim();
    if (password)               update.passwordHash = bcrypt.hashSync(password, 8);
    if (role !== undefined)     update.role = role;
    if (district !== undefined) update.district = district;
    if (active !== undefined)   update.active = !!active;

    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select("-passwordHash");
    if (!user) return res.status(404).json({ error: "Хэрэглэгч олдсонгүй" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// PATCH /api/users/:id/toggle
router.patch("/:id/toggle", auth, superAdminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "Хэрэглэгч олдсонгүй" });
    user.active = !user.active;
    await user.save();
    const { passwordHash: _, ...safe } = user.toObject();
    res.json(safe);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// DELETE /api/users/:id
router.delete("/:id", auth, superAdminOnly, async (req, res) => {
  try {
    if (req.params.id === req.user.id) return res.status(400).json({ error: "Өөрийгөө устгах боломжгүй" });
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: "Хэрэглэгч олдсонгүй" });
    res.json({ message: "Устгалаа" });
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

export default router;
