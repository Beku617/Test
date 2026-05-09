import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// ── User ─────────────────────────────────────────────────────────────────────
const userSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  email:        { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role:         { type: String, enum: ["super_admin", "worker", "citizen"], default: "citizen" },
  district:     { type: String, default: "СХД" },
  active:       { type: Boolean, default: true },
}, { timestamps: true });

userSchema.virtual("createdAt_mn").get(function () {
  return this.createdAt?.toLocaleDateString("mn-MN").replace(/\//g, ".");
});

export const User = mongoose.model("User", userSchema);

// ── Staff ─────────────────────────────────────────────────────────────────────
const staffSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  role:   { type: String, required: true },
  dept:   { type: String, required: true },
  active: { type: Boolean, default: true },
  img:    { type: String, default: "" },
});

export const Staff = mongoose.model("Staff", staffSchema);

// ── Comment (subdocument) ─────────────────────────────────────────────────────
const commentSchema = new mongoose.Schema({
  author: String,
  role:   String,
  text:   String,
  date:   String,
  images: [String],
});

// ── History (subdocument) ─────────────────────────────────────────────────────
const historySchema = new mongoose.Schema({
  status: String,
  date:   String,
  author: String,
});

// ── Ticket ───────────────────────────────────────────────────────────────────
const ticketSchema = new mongoose.Schema({
  ticketId:  { type: String, unique: true },   // e.g. "#88421"
  status:    { type: String, enum: ["Шинэ", "Хянагдаж буй", "Шийдвэрлэсэн", "Нууцалсан"], default: "Шинэ" },
  title:     { type: String, required: true },
  desc:      { type: String, required: true },
  location:  { type: String, default: "" },
  hidden:    { type: Boolean, default: false },
  date:      { type: String },
  reporter:  { type: String },
  phone:     { type: String, default: "" },
  images:    [String],
  comments:  [commentSchema],
  history:   [historySchema],
  assignee:  { type: String, default: "" },
  priority:  { type: String, default: "Энгийн" },
  category:  { type: String, default: "Бусад" },
}, { timestamps: true });

export const Ticket = mongoose.model("Ticket", ticketSchema);

// ── News ──────────────────────────────────────────────────────────────────────
const newsSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  content:  { type: String, required: true },
  category: { type: String, default: "Бусад" },
  date:     { type: String },
  author:   { type: String },
  image:    { type: String, default: "" },
  pinned:   { type: Boolean, default: false },
}, { timestamps: true });

export const News = mongoose.model("News", newsSchema);

// ── Seed helper ───────────────────────────────────────────────────────────────
export async function seedDB() {
  // Seed users
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    await User.insertMany([
      { name: "Б.Болд",    email: "superadmin@admin.mn", passwordHash: bcrypt.hashSync("admin123", 8),  role: "super_admin", district: "СХД", active: true },
      { name: "Г.Ану",     email: "worker@admin.mn",     passwordHash: bcrypt.hashSync("worker123", 8), role: "worker",      district: "БЗД", active: true },
      { name: "А.Наран",   email: "naran@example.mn",    passwordHash: bcrypt.hashSync("pass123", 8),   role: "worker",      district: "СБД", active: true },
      { name: "Д.Тэмүжин", email: "temujin@example.mn",  passwordHash: bcrypt.hashSync("pass123", 8),   role: "citizen",     district: "БГД", active: true },
      { name: "О.Сарнай",  email: "sarnai@example.mn",   passwordHash: bcrypt.hashSync("pass123", 8),   role: "citizen",     district: "ХУД", active: false },
      { name: "Э.Мөнх",   email: "munkh@example.mn",    passwordHash: bcrypt.hashSync("pass123", 8),   role: "citizen",     district: "СХД", active: true },
      { name: "Б.Дэлгэр",  email: "delger@example.mn",   passwordHash: bcrypt.hashSync("pass123", 8),   role: "worker",      district: "БЗД", active: true },
    ]);
    console.log("✅ Users seeded");
  }

  // Seed staff
  const staffCount = await Staff.countDocuments();
  if (staffCount === 0) {
    await Staff.insertMany([
      { name: "Б. Бат-Эрдэнэ", role: "Ахлах мэргэжилтэн", dept: "Дэд бүтцийн хэлтэс",  active: true,  img: "" },
      { name: "Г. Сарантуяа",  role: "Мэдээллийн ажилтан",  dept: "Нийгмийн халамж",     active: false, img: "" },
      { name: "О. Тэмүүлэн",   role: "Байцаагч",            dept: "Тээврийн хяналт",      active: true,  img: "" },
    ]);
    console.log("✅ Staff seeded");
  }

  // Seed tickets
  const ticketCount = await Ticket.countDocuments();
  if (ticketCount === 0) {
    const now = new Date().toLocaleString("mn-MN", { hour12: false }).replace(/\//g, ".");
    await Ticket.insertMany([
      {
        ticketId: "#88421", status: "Шинэ",
        title: "Замын нүх засах хүсэлт",
        desc: "Баянзүрх дүүргийн 26-р хорооны нутаг дэвсгэрт зам дээр том нүх үүссэн байна.",
        location: "Баянзүрх дүүрэг, 26-р хороо", hidden: false,
        date: "2024.11.15", reporter: "Д.Мөнхбаяр", phone: "9911-2233", images: [],
        comments: [{ author: "Б.Болд", role: "Инженер", text: "Хүсэлтийг хүлээн авлаа.", date: "2024.11.15 10:30", images: [] }],
        history: [{ status: "Шинэ", date: "2024.11.15 09:00", author: "Систем" }],
        assignee: "Б.Болд", priority: "Яаралтай", category: "Зам засвар",
      },
      {
        ticketId: "#88390", status: "Нууцалсан",
        title: "Хог хаягдлын асуудал",
        desc: "Сүхбаатар дүүргийн 1-р хорооны байрны гадаа их хэмжээний хог овоорсон байна.",
        location: "Сүхбаатар дүүрэг, 1-р хороо", hidden: true,
        date: "2024.11.14", reporter: "Э.Сарнай", phone: "9922-4455", images: [],
        comments: [], history: [
          { status: "Шинэ", date: "2024.11.14 08:00", author: "Систем" },
          { status: "Нууцалсан", date: "2024.11.14 09:30", author: "А.Наран" },
        ],
        assignee: "", priority: "Энгийн", category: "Хог хаягдал",
      },
      {
        ticketId: "#88415", status: "Хянагдаж буй",
        title: "Гэрэлтүүлэг ажиллахгүй байна",
        desc: "Хан-Уул дүүргийн 15-р хорооны явган хүний замын гэрэлтүүлэг 3 хоног ажилласангүй.",
        location: "Хан-Уул дүүрэг, 15-р хороо", hidden: false,
        date: "2024.11.13", reporter: "Г.Тэмүүлэн", phone: "9933-6677", images: [],
        comments: [
          { author: "А.Наран", role: "Менежер", text: "Цахилгааны хэлтэст мэдэгдлээ.", date: "2024.11.13 14:00", images: [] },
          { author: "О.Тэмүүлэн", role: "Байцаагч", text: "Газар дээр очиж үзлэг хийлээ.", date: "2024.11.14 10:00", images: [] },
        ],
        history: [
          { status: "Шинэ", date: "2024.11.13 08:00", author: "Систем" },
          { status: "Хянагдаж буй", date: "2024.11.13 14:00", author: "А.Наран" },
        ],
        assignee: "О.Тэмүүлэн", priority: "Дунд", category: "Гэрэлтүүлэг",
      },
    ]);
    console.log("✅ Tickets seeded");
  }

  // Seed news
  const newsCount = await News.countDocuments();
  if (newsCount === 0) {
    await News.insertMany([
      { title: "СХД-ийн замын засвар амжилттай дууслаа", content: "Сүхбаатар дүүргийн 18-р хорооны төв замын засвар ажил амжилттай дуусгавар болж, иргэдийн аюулгүй зорчих нөхцөл бүрдлээ.", category: "Дэд бүтэц", date: "2023.11.15", author: "Б.Болд", image: "", pinned: true },
      { title: "БЗД 2-р хорооны гэрэлтүүлэг шинэчлэгдлээ", content: "Баянзүрх дүүргийн 2-р хорооны гудамжны гэрэлтүүлгийг шинэ LED технологиор сольж, аюулгүй орчин бүрдүүллээ.", category: "Гэрэлтүүлэг", date: "2023.11.14", author: "Г.Ану", image: "", pinned: false },
      { title: "Иргэдийн хүсэлтийн шийдвэрлэлт 85%-д хүрлээ", content: "2023 оны 11-р сарын байдлаар нийт ирсэн хүсэлтийн 85% нь амжилттай шийдвэрлэгдсэн байна.", category: "Тайлан", date: "2023.11.10", author: "А.Наран", image: "", pinned: false },
    ]);
    console.log("✅ News seeded");
  }
}
