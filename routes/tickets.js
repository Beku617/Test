import { Router } from "express";
import { Ticket } from "../models.js";
import { auth } from "../middleware/auth.js";
import { v4 as uuid } from "uuid";

const router = Router();

function nowMN() {
  return new Date().toLocaleString("mn-MN", { hour12: false }).replace(/\//g, ".");
}

// GET /api/tickets  ?status=&search=&priority=&category=
router.get("/", auth, async (req, res) => {
  try {
    const { status, search, priority, category } = req.query;
    const filter = {};

    if (status && status !== "Бүгд") filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { ticketId: { $regex: search, $options: "i" } },
      ];
    }

    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// GET /api/tickets/stats
router.get("/stats", auth, async (req, res) => {
  try {
    const total    = await Ticket.countDocuments();
    const pending  = await Ticket.countDocuments({ status: "Хянагдаж буй" });
    const assigned = await Ticket.countDocuments({ assignee: { $ne: "" } });
    const resolved = await Ticket.countDocuments({ status: "Шийдвэрлэсэн" });

    const byCategoryAgg = await Ticket.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);
    const byCategory = {};
    byCategoryAgg.forEach(b => { byCategory[b._id] = b.count; });

    res.json({ total, pending, assigned, resolved, byCategory });
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// GET /api/tickets/:id
router.get("/:id", auth, async (req, res) => {
  try {
    const ticket = await Ticket.findOne({ ticketId: req.params.id }) || await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Хүсэлт олдсонгүй" });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// POST /api/tickets
router.post("/", auth, async (req, res) => {
  try {
    const { title, desc, location, reporter, phone, priority, category, images } = req.body;
    if (!title || !desc) return res.status(400).json({ error: "Гарчиг болон тайлбар шаардлагатай" });

    const count = await Ticket.countDocuments();
    const now = nowMN();
    const ticket = await Ticket.create({
      ticketId: "#" + (90000 + count + 1),
      status: "Шинэ",
      title, desc,
      location: location || "",
      hidden: false,
      date: now.split(" ")[0],
      reporter: reporter || req.user.name,
      phone: phone || "",
      images: images || [],
      comments: [],
      history: [{ status: "Шинэ", date: now, author: req.user.name }],
      assignee: "",
      priority: priority || "Энгийн",
      category: category || "Бусад",
    });
    res.status(201).json(ticket);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// PATCH /api/tickets/:id/status
router.patch("/:id/status", auth, async (req, res) => {
  try {
    const { status, assignee } = req.body;
    const validStatuses = ["Шинэ", "Хянагдаж буй", "Шийдвэрлэсэн", "Нууцалсан"];
    if (!validStatuses.includes(status)) return res.status(400).json({ error: "Буруу төлөв" });

    const ticket = await Ticket.findOne({ ticketId: req.params.id }) || await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Хүсэлт олдсонгүй" });

    const now = nowMN();
    ticket.status = status;
    ticket.hidden = status === "Нууцалсан";
    if (assignee !== undefined) ticket.assignee = assignee;
    ticket.history.push({ status, date: now, author: req.user.name });
    await ticket.save();
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// POST /api/tickets/:id/comments
router.post("/:id/comments", auth, async (req, res) => {
  try {
    const { text, images } = req.body;
    if (!text?.trim() && (!images || images.length === 0)) {
      return res.status(400).json({ error: "Тайлбар эсвэл зураг шаардлагатай" });
    }

    const ticket = await Ticket.findOne({ ticketId: req.params.id }) || await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Хүсэлт олдсонгүй" });

    const comment = {
      author: req.user.name,
      role: req.user.role === "super_admin" ? "Админ" : "Ажилтан",
      text: text?.trim() || "",
      date: nowMN(),
      images: images || [],
    };
    ticket.comments.push(comment);
    await ticket.save();
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

// DELETE /api/tickets/:id
router.delete("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "super_admin") return res.status(403).json({ error: "Зөвхөн Super Admin" });
    const ticket = await Ticket.findOneAndDelete({ ticketId: req.params.id }) || await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Хүсэлт олдсонгүй" });
    res.json({ message: "Устгалаа" });
  } catch (err) {
    res.status(500).json({ error: "Серверийн алдаа" });
  }
});

export default router;
