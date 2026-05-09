// ── In-memory "database" ────────────────────────────────────────────────────
// Mirrors all seed data from the React UI pages exactly.

import { v4 as uuid } from "uuid";
import bcrypt from "bcryptjs";

// ── Users ────────────────────────────────────────────────────────────────────
export const users = [
  { id: "u1", name: "Б.Болд",    email: "superadmin@admin.mn", passwordHash: bcrypt.hashSync("admin123", 8),  role: "super_admin", district: "СХД", createdAt: "2023.10.01", active: true },
  { id: "u2", name: "Г.Ану",     email: "worker@admin.mn",     passwordHash: bcrypt.hashSync("worker123", 8), role: "worker",      district: "БЗД", createdAt: "2023.10.05", active: true },
  { id: "u3", name: "А.Наран",   email: "naran@example.mn",    passwordHash: bcrypt.hashSync("pass123", 8),   role: "worker",      district: "СБД", createdAt: "2023.10.08", active: true },
  { id: "u4", name: "Д.Тэмүжин", email: "temujin@example.mn",  passwordHash: bcrypt.hashSync("pass123", 8),   role: "citizen",     district: "БГД", createdAt: "2023.11.01", active: true },
  { id: "u5", name: "О.Сарнай",  email: "sarnai@example.mn",   passwordHash: bcrypt.hashSync("pass123", 8),   role: "citizen",     district: "ХУД", createdAt: "2023.11.03", active: false },
  { id: "u6", name: "Э.Мөнх",   email: "munkh@example.mn",    passwordHash: bcrypt.hashSync("pass123", 8),   role: "citizen",     district: "СХД", createdAt: "2023.11.10", active: true },
  { id: "u7", name: "Б.Дэлгэр",  email: "delger@example.mn",   passwordHash: bcrypt.hashSync("pass123", 8),   role: "worker",      district: "БЗД", createdAt: "2023.11.12", active: true },
];

// ── Staff ────────────────────────────────────────────────────────────────────
export const staff = [
  { id: "s1", name: "Б. Бат-Эрдэнэ", role: "Ахлах мэргэжилтэн", dept: "Дэд бүтцийн хэлтэс",  active: true,  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAadC2wfP_i_-z7BSnr26Z0238d85cEPpw5KtnVGAb9YDJC9nhKMJfymIXFKexAPmKhUOr2i-zNXrg3PnVV_LD4UcA1uWD24zbM1hEjcL0XmTeHrZmDBSjUraPE610-avjPPHE_02uZsOSjnMN0-5qQL_GDRt_Oler2ayILDuG23mG5V3cvvzuZQW-3oFk7X-XQiqCntPrWXFWCBuONce9zdJfSkNlaRREKhOPwvQR1qeu0ZJfQMvBbqLmPXAc7d2Je2buIh0S1GX8" },
  { id: "s2", name: "Г. Сарантуяа",  role: "Мэдээллийн ажилтан",  dept: "Нийгмийн халамж",     active: false, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAC5BEgsAjkTuoKKcI9aY42gfuiCbkhwbQTon3iCrgCmyjQjED5c06TVtsj-7ArnnOrx0coi8AIsMQkpH478wuvOm97MKqfnjVVwdZ_8ldMmJ0sK4viB1iOxXUU271BRLcoiZVbD1HeS2gOa3YpiZg8CmPGzIwL1nOnN78C2toPJf4SxN3h9M_LetkHsOABcbWGzPdpML08ScY6Fl-koGPAl35mYpcgjgb6AeT59Ng3wk2uuGkx_v39uDvb4AL9sCRzbDqQVDgeE-s" },
  { id: "s3", name: "О. Тэмүүлэн",   role: "Байцаагч",            dept: "Тээврийн хяналт",      active: true,  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5GzTIdFb5iPub93Z0FXVKV4wwJz-sOW8eOQl72QrrUYQpV_-kJNefkquotsoijCaaI2xygxxGPYZmFKm1y61UTJBJ3CSB6HZdXaPgHilcfgUausVtdh_EHpSsd5meGtxgaWQAyQLMC0EVzdRi8eXTzvJ4E42cJtnaJBmMB_zS7tU1wnec_2u81puSBqqcL4DXPY9XuqMWseZkMtvD2iqJozAFuFJ26GewYpKmXb6ToTq-U2htSFBuLnS2BavJAOcZOF7Sb15KuG8" },
];

// ── Tickets (Requests) ────────────────────────────────────────────────────────
export const tickets = [
  {
    id: "#88421",
    status: "Шинэ",
    title: "Замын нүх засах хүсэлт",
    desc: "Баянзүрх дүүргийн 26-р хорооны нутаг дэвсгэрт зам дээр том нүх үүссэн байна. Машин унаа гэмтэж эхэллээ, яаралтай засах шаардлагатай.",
    location: "Баянзүрх дүүрэг, 26-р хороо",
    hidden: false,
    date: "2024.11.15",
    reporter: "Д.Мөнхбаяр",
    phone: "9911-2233",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuAgRt6f_dVEVhtIoKhvwLMWeh1kPVv7GWRvhTOQPcqMPlu69wAeHZujEW0-RQGm6OY6d-IPWZiT97iUOdvF1SrEeJGYFXirLL4r26nkKu9XOSO99S5KxNKHn-vIgwSsW3EF7LIRlEA5adq9NWuiDWe-Z6DVW-flqOddKvW0AXhQk29DZ05DuSDy_OBoAdj3DMpIerRESk-c1XqCi_5msWZtfvaS4Yaxp3xWsjnwNzphCOJyy2NNW38uKbyL_yyVMaXZriY3xN49Ri4"],
    comments: [
      { id: "c1", author: "Б.Болд", role: "Инженер", text: "Хүсэлтийг хүлээн авлаа. Газар дээр очиж үзнэ.", date: "2024.11.15 10:30", images: [] }
    ],
    history: [
      { status: "Шинэ", date: "2024.11.15 09:00", author: "Систем" }
    ],
    assignee: "Б.Болд",
    priority: "Яаралтай",
    category: "Зам засвар",
  },
  {
    id: "#88390",
    status: "Нууцалсан",
    title: "Хог хаягдлын асуудал",
    desc: "Сүхбаатар дүүргийн 1-р хорооны байрны гадаа их хэмжээний хог овоорсон байна.",
    location: "Сүхбаатар дүүрэг, 1-р хороо",
    hidden: true,
    date: "2024.11.14",
    reporter: "Э.Сарнай",
    phone: "9922-4455",
    images: [],
    comments: [],
    history: [
      { status: "Шинэ",       date: "2024.11.14 08:00", author: "Систем" },
      { status: "Нууцалсан",  date: "2024.11.14 09:30", author: "А.Наран" },
    ],
    assignee: "",
    priority: "Энгийн",
    category: "Хог хаягдал",
  },
  {
    id: "#88415",
    status: "Хянагдаж буй",
    title: "Гэрэлтүүлэг ажиллахгүй байна",
    desc: "Хан-Уул дүүргийн 15-р хорооны явган хүний замын гэрэлтүүлэг 3 хоног ажилласангүй.",
    location: "Хан-Уул дүүрэг, 15-р хороо",
    hidden: false,
    date: "2024.11.13",
    reporter: "Г.Тэмүүлэн",
    phone: "9933-6677",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuAZRhr6Q48d2KfXGrRCATpTKf_JRZMsiwIymD9WrUHV-Z8C9_lpthmwsMitrDrlAvQ_Z1g6fHw5PUU6Dzb6McNNXiqP1X4uG06-tg0gQ_kWskAr9et6UioAH18ri1SjYxGOkiurzUalgMdyvdff19Mrdwvvlmkl9hi6_MnqNtCr3TpYiqpYgOopI4azv_QCka2jm4IKY5KSy-kkL3iT4k_r4KsROmgq4wjKod5BD7ygX1tWxVVoAuXmfQyktHJGpvsSDjl63SWKYfE"],
    comments: [
      { id: "c2", author: "А.Наран", role: "Менежер",   text: "Цахилгааны хэлтэст мэдэгдлээ.", date: "2024.11.13 14:00", images: [] },
      { id: "c3", author: "О.Тэмүүлэн", role: "Байцаагч", text: "Газар дээр очиж үзлэг хийлээ. Гэрлийн багана солих шаардлагатай.", date: "2024.11.14 10:00", images: [] },
    ],
    history: [
      { status: "Шинэ",          date: "2024.11.13 08:00", author: "Систем" },
      { status: "Хянагдаж буй", date: "2024.11.13 14:00", author: "А.Наран" },
    ],
    assignee: "О.Тэмүүлэн",
    priority: "Дунд",
    category: "Гэрэлтүүлэг",
  },
];

// ── News ──────────────────────────────────────────────────────────────────────
export const news = [
  {
    id: "n1",
    title: "СХД-ийн замын засвар амжилттай дууслаа",
    content: "Сүхбаатар дүүргийн 18-р хорооны төв замын засвар ажил 2023 оны 11-р сарын 15-нд амжилттай дуусгавар болж, иргэдийн аюулгүй зорчих нөхцөл бүрдлээ.",
    category: "Дэд бүтэц",
    date: "2023.11.15",
    author: "Б.Болд",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPQILbJ0JTm50p_W3FL8qHEWudnmYnzoRv-G6fZL7R5UHPEBgbudmh8n2eHrNc1ASSJvHTj21K-sKCj1qUh1JMz0BWno0GdfATaJ0iy2ird58-1jJ8RQTawqZz9SGTZj9MWCl2seA71rz-WZCfddKqnaNwC5wLnltzoNOv0_eN7qTFD11H9VMOtsvaq2yyL0a1YP0t2hQfKfoIn5gmZSbWMhwS1X2J1Y4JJMPUJQvkSFuY9Y4cU1gDZy8Ea_wWnU2Q-SBSvsxcK2k",
    pinned: true,
  },
  {
    id: "n2",
    title: "БЗД 2-р хорооны гэрэлтүүлэг шинэчлэгдлээ",
    content: "Баянзүрх дүүргийн 2-р хорооны гудамжны гэрэлтүүлгийг шинэ LED технологиор сольж, аюулгүй орчин бүрдүүллээ. Нийт 48 гэрлийн багана шинэчлэгдсэн байна.",
    category: "Гэрэлтүүлэг",
    date: "2023.11.14",
    author: "Г.Ану",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd7XLrAeeLifQBht3yI8RAWlZ9AybClHRCug9_tuLnhfrKas6-RSzR1hHaEscod2m1IQKMEYl4W1tLwUMd6Lj7VD4K6U8Jap8rXmAD8ytHcOvPv6xmvGs6r73sdEOo8kSXM1vBQUgKY6CpGFuN3VTijyjkXzS52fgi0dzwhtlAYowb9D0ZVFrV8nz8eKWM0oA__nAMdEQH1MEzo9i9MFWz5Ua0ZBvPlFjT6-T34OdUN-V7OQrtAEW74rMBmHoRA1q-TcuBuxBTDIk",
    pinned: false,
  },
  {
    id: "n3",
    title: "Иргэдийн хүсэлтийн шийдвэрлэлт 85%-д хүрлээ",
    content: "2023 оны 11-р сарын байдлаар нийт ирсэн хүсэлтийн 85% нь амжилттай шийдвэрлэгдсэн байна. Энэ нь өнгөрсөн оны мөн үетэй харьцуулахад 12%-иар өссөн үзүүлэлт юм.",
    category: "Тайлан",
    date: "2023.11.10",
    author: "А.Наран",
    image: "",
    pinned: false,
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
export function nowMN() {
  return new Date().toLocaleString("mn-MN", { hour12: false }).replace(/\//g, ".");
}

export { uuid };
