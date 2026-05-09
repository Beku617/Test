import { Router } from "express";
import { News } from "../models.js";
import { auth } from "../middleware/auth.js";

const router = Router();

function nowMN() {
  return new Date().toLocaleString("mn-MN", { hour12: false }).replace(/\//g, ".");
}

// GET /api/news  ?category=&search=&pinned=
router.get("/", auth, async (req, res) => {
  try {
    const { category, search, pinned } = req.query;
    const filter = {};

    if (category && category !== "Бүгд") filter.category = category;
    if (pinned === "true") filter.pinned = true;
    if (search) {
      filter.$or = [
        { title:   { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const news = await News.find(filter).sort({ pinned: -1, date: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// GET /api/news/:id
router.get("/:id", auth, async (req, res) => {
  try {
    const item = await News.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Мэдээ олдсонгүй" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// POST /api/news
router.post("/", auth, async (req, res) => {
  try {
    const { title, content, category, image, pinned } = req.body;
    if (!title?.trim() || !content?.trim()) return res.status(400).json({ error: "Гарчиг болон агуулга шаардлагатай" });

    const item = await News.create({
      title: title.trim(),
      content: content.trim(),
      category: category || "Бусад",
      date: nowMN().split(" ")[0],
      author: req.user.name,
      image: image || "",
      pinned: !!pinned,
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// PUT /api/news/:id
router.put("/:id", auth, async (req, res) => {
  try {
    const { title, content, category, image, pinned } = req.body;
    const update = {};
    if (title !== undefined)    update.title = title.trim();
    if (content !== undefined)  update.content = content.trim();
    if (category !== undefined) update.category = category;
    if (image !== undefined)    update.image = image;
    if (pinned !== undefined)   update.pinned = !!pinned;

    const item = await News.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!item) return res.status(404).json({ error: "Мэдээ олдсонгүй" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// DELETE /api/news/:id
router.delete("/:id", auth, async (req, res) => {
  try {
    const item = await News.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: "Мэдээ олдсонгүй" });
    res.json({ message: "Устгалаа" });
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

export default router;
