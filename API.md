# 🔧 Admin Backend — API Reference

Base URL: `http://localhost:3001`

All endpoints except `POST /api/auth/login` require:
```
Authorization: Bearer <token>
```

---

## 🔐 Auth

### POST `/api/auth/login`
Login хийх. Token буцаана.

**Body:**
```json
{ "email": "superadmin@admin.mn", "password": "admin123" }
```

**Response:**
```json
{
  "token": "eyJ...",
  "user": { "id": "u1", "name": "Б.Болд", "role": "super_admin", ... }
}
```

**Demo credentials:**
| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@admin.mn | admin123 |
| Worker | worker@admin.mn | worker123 |

---

### GET `/api/auth/me`
Одоогийн нэвтэрсэн хэрэглэгчийн мэдээлэл авах.

---

## 🎫 Tickets (Хүсэлтүүд)

### GET `/api/tickets`
| Query | Тайлбар |
|-------|---------|
| `status` | Шинэ / Хянагдаж буй / Шийдвэрлэсэн / Нууцалсан |
| `search` | Гарчиг эсвэл ID-аар хайх |
| `priority` | Яаралтай / Дунд / Энгийн |
| `category` | Зам засвар / Гэрэлтүүлэг / Хог хаягдал |

### GET `/api/tickets/stats`
Dashboard-ын тоо баримт. Response:
```json
{ "total": 3, "pending": 1, "assigned": 2, "resolved": 0, "byCategory": {...} }
```

### GET `/api/tickets/:id`
Нэг ticket-ийн дэлгэрэнгүй.

### POST `/api/tickets`
Шинэ хүсэлт үүсгэх.
```json
{
  "title": "Замын нүх",
  "desc": "Тайлбар...",
  "location": "БЗД, 5-р хороо",
  "reporter": "Д.Мөнх",
  "phone": "9911-2233",
  "priority": "Яаралтай",
  "category": "Зам засвар",
  "images": ["base64..."]
}
```

### PATCH `/api/tickets/:id/status`
Төлөв өөрчлөх.
```json
{ "status": "Шийдвэрлэсэн", "assignee": "Б.Болд" }
```

### POST `/api/tickets/:id/comments`
Сэтгэгдэл нэмэх.
```json
{ "text": "Тайлбар...", "images": ["base64..."] }
```

### DELETE `/api/tickets/:id` *(super_admin only)*
Ticket устгах.

---

## 📰 News (Мэдээ)

### GET `/api/news`
| Query | Тайлбар |
|-------|---------|
| `category` | Дэд бүтэц / Гэрэлтүүлэг / ... |
| `search` | Гарчиг, агуулгаар хайх |
| `pinned` | `true` = зөвхөн тогтоосон мэдээ |

### GET `/api/news/:id`
### POST `/api/news`
```json
{ "title": "...", "content": "...", "category": "Тайлан", "image": "url", "pinned": false }
```
### PUT `/api/news/:id`
### DELETE `/api/news/:id`

---

## 👥 Users (Хэрэглэгчид) — Super Admin only

### GET `/api/users`
| Query | Тайлбар |
|-------|---------|
| `role` | citizen / worker / super_admin |
| `search` | Нэр, имэйлээр хайх |
| `active` | true / false |

### GET `/api/users/:id`
### POST `/api/users`
```json
{ "name": "Г.Ану", "email": "anu@test.mn", "password": "pass123", "role": "worker", "district": "БЗД" }
```
### PUT `/api/users/:id`
### PATCH `/api/users/:id/toggle`
Идэвхтэй/идэвхгүй солих.
### DELETE `/api/users/:id`

---

## 👷 Staff (Ажилчид)

### GET `/api/staff`
| Query | Тайлбар |
|-------|---------|
| `search` | Нэрээр хайх |
| `dept` | Хэлтсээр шүүх |
| `active` | true / false |

### GET `/api/staff/:id`
### POST `/api/staff` *(super_admin only)*
```json
{ "name": "Б. Бат", "role": "Байцаагч", "dept": "Тээврийн хяналт", "img": "url" }
```
### PUT `/api/staff/:id` *(super_admin only)*
### PATCH `/api/staff/:id/toggle`
Идэвхтэй/идэвхгүй солих.
### DELETE `/api/staff/:id` *(super_admin only)*

---

## 📊 Statistics

### GET `/api/statistics`
StatisticsPage-д хэрэглэх бүх тоо баримт. Response:
```json
{
  "kpis": { "total": 3, "resolved": 0, "pending": 1, "resolutionRate": 0, "avgDays": 2.4 },
  "byCategory": { "Зам засвар": 1, ... },
  "byPriority": { "Яаралтай": 1, ... },
  "districtPerf": [ { "name": "Баянзүрх", "pct": 92 }, ... ],
  "staffPerf": [ { "initials": "БТ", "name": "Б. Тэмүүлэн", ... } ],
  "weeklyTrend": [ { "day": "Даваа", "incoming": 75, "resolved": 50 }, ... ]
}
```

---

## ❤️ Health

### GET `/api/health`
```json
{ "status": "ok", "time": "2024-11-15T..." }
```

---

## 🔑 Role permissions summary

| Endpoint | worker | super_admin |
|----------|--------|-------------|
| GET tickets/news/staff/stats | ✅ | ✅ |
| POST/PATCH tickets | ✅ | ✅ |
| POST/PUT/DELETE news | ✅ | ✅ |
| PATCH staff toggle | ✅ | ✅ |
| POST/PUT/DELETE staff | ❌ | ✅ |
| All /users routes | ❌ | ✅ |

---

## 🚀 Ажиллуулах

```bash
cd server
npm install
npm run dev    # auto-reload (node --watch)
# эсвэл
npm start
```

> **Анхаарах:** Энэхүү backend нь in-memory хадгалалт ашигладаг тул server дахин эхлүүлэхэд өгөгдөл арилна. Production орчинд MongoDB эсвэл PostgreSQL холбоно уу.
