import { Router } from "express";
import { Staff } from "../models.js";
import { auth, superAdminOnly } from "../middleware/auth.js";

const router = Router();

// GET /api/staff  ?search=&dept=&active=
router.get("/", auth, async (req, res) => {
  try {
    const { search, dept, active } = req.query;
    const filter = {};

    if (dept && dept !== "Бүх хэлтэс") filter.dept = dept;
    if (active !== undefined) filter.active = active === "true";
    if (search) filter.name = { $regex: search, $options: "i" };

    const staff = await Staff.find(filter).sort({ name: 1 });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// GET /api/staff/:id
router.get("/:id", auth, async (req, res) => {
  try {
    const item = await Staff.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Ажилтан олдсонгүй" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// POST /api/staff
router.post("/", auth, superAdminOnly, async (req, res) => {
  try {
    const { name, role, dept, img } = req.body;
    if (!name?.trim() || !role?.trim() || !dept?.trim()) {
      return res.status(400).json({ error: "Нэр, үүрэг, хэлтэс шаардлагатай" });
    }
    const item = await Staff.create({ name: name.trim(), role: role.trim(), dept: dept.trim(), active: true, img: img || "" });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// PUT /api/staff/:id
router.put("/:id", auth, superAdminOnly, async (req, res) => {
  try {
    const { name, role, dept, img, active } = req.body;
    const update = {};
    if (name !== undefined)   update.name = name.trim();
    if (role !== undefined)   update.role = role.trim();
    if (dept !== undefined)   update.dept = dept.trim();
    if (img !== undefined)    update.img = img;
    if (active !== undefined) update.active = !!active;

    const item = await Staff.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!item) return res.status(404).json({ error: "Ажилтан олдсонгүй" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// PATCH /api/staff/:id/toggle
router.patch("/:id/toggle", auth, async (req, res) => {
  try {
    const item = await Staff.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Ажилтан олдсонгүй" });
    item.active = !item.active;
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// DELETE /api/staff/:id
router.delete("/:id", auth, superAdminOnly, async (req, res) => {
  try {
    const item = await Staff.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: "Ажилтан олдсонгүй" });
    res.json({ message: "Устгалаа" });
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

export default router;
