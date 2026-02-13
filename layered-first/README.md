# CampusEvent - Layered-First Architecture

Platform manajemen acara kampus yang dibangun dengan **Layered-First Architecture** (arsitektur berbasis layer teknis).

## 🏗️ Arsitektur: Layered-First

Layered-First Architecture mengorganisir kode berdasarkan **tipe teknis** atau **layer fungsional**. Setiap layer memiliki tanggung jawab teknis yang spesifik.

### Struktur Folder

```
src/
├── components/          # Semua komponen UI
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Card.jsx
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── LoginForm.jsx
│   ├── RegisterForm.jsx
│   ├── EventCard.jsx
│   ├── EventList.jsx
│   ├── EventFilters.jsx
│   ├── TicketItem.jsx
│   └── TicketList.jsx
├── pages/               # Komponen halaman/route
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── EventDetailPage.jsx
│   └── TicketHistoryPage.jsx
├── services/            # Layer business logic & API calls
│   ├── authService.js
│   ├── eventService.js
│   └── ticketService.js
├── hooks/               # Custom React hooks
│   ├── useAuth.js
│   ├── useEvents.js
│   ├── useTickets.js
│   └── useLocalStorage.js
├── contexts/            # React Context providers
│   └── AuthContext.jsx
├── utils/               # Helper functions
│   ├── dateFormatter.js
│   └── validators.js
├── constants/           # Konstanta & mock data
│   ├── mockData.js
│   └── routes.js
└── router/              # Routing configuration
    ├── AppRouter.jsx
    └── ProtectedRoute.jsx
```

## ✨ Fitur

### 1. Auth Module

- ✅ Login dengan validasi
- ✅ Register user baru
- ✅ Protected routes (halaman yang memerlukan autentikasi)
- ✅ Persistent login dengan localStorage

### 2. Event Discovery

- ✅ Browse semua event kampus
- ✅ Search event by keyword
- ✅ Filter by kategori (Seminar, Workshop, Kompetisi, Webinar)
- ✅ Event detail page dengan informasi lengkap
- ✅ Registrasi ke event

### 3. Ticketing

- ✅ Riwayat tiket yang sudah didaftar
- ✅ Status tiket (Active, Expired, Cancelled)
- ✅ Detail tiket dengan QR code

## 🚀 Cara Menjalankan

### Prerequisites

- Node.js v18+
- npm atau yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Jalankan development server:

```bash
npm run dev
```

3. Buka browser di `http://localhost:5173`

### Demo Account

Untuk login, gunakan credentials berikut:

- **Email**: john@campus.edu
- **Password**: password123

## 🎯 Keunggulan Layered-First Architecture

### ✅ Kelebihan

1. **Mudah Dipahami untuk Pemula**
   - Struktur intuitif berdasarkan tipe file
   - Developer baru mudah menemukan di mana harus menaruh kode

2. **Reusability Tinggi**
   - Komponen di `/components` bisa dipakai di mana saja
   - Services dan utils mudah di-share antar fitur

3. **Cocok untuk Aplikasi Kecil-Menengah**
   - Simple dan straightforward
   - Tidak over-engineering untuk project kecil

4. **Testing Lebih Mudah**
   - Services dan utils terisolasi
   - Mock dependencies lebih mudah

### ⚠️ Kekurangan

1. **Sulit Di-scale untuk Aplikasi Besar**
   - Folder `/components` bisa jadi sangat besar
   - Sulit menemukan file yang berhubungan satu fitur

2. **Tight Coupling Risk**
   - Fitur-fitur bisa saling bergantung tanpa batasan jelas
   - Sulit untuk extract fitur jadi microservice

3. **Cognitive Load Tinggi**
   - Untuk menambah 1 fitur, harus buka banyak folder berbeda
   - "Jump around" antar folder saat development

4. **Tidak Ada Ownership Jelas**
   - Sulit assign feature ownership ke tim tertentu
   - Conflicts lebih sering di Git (semua edit folder yang sama)

## 📊 Kapan Menggunakan Layered-First?

Gunakan layered-first jika:

- ✅ Tim kecil (1-5 developer)
- ✅ Aplikasi sederhana-menengah
- ✅ Fokus pada rapid prototyping
- ✅ Tim familiar dengan seluruh codebase
- ✅ Tidak ada rencana extract ke microservices

## 🔄 Perbandingan dengan Feature-First

Lihat project `feature-first/` untuk melihat implementasi yang sama dengan arsitektur berbeda.

| Aspek           | Layered-First           | Feature-First              |
| --------------- | ----------------------- | -------------------------- |
| Organisasi      | By technical concern    | By business domain         |
| Scalability     | Baik untuk small-medium | Excellent untuk large apps |
| Team Ownership  | Sulit                   | Mudah (per feature)        |
| Reusability     | Sangat mudah            | Perlu export explicit      |
| Learning Curve  | Mudah                   | Medium                     |
| File Navigation | By type                 | By feature                 |

## 🛠️ Tech Stack

- **React 18** - UI Library
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool & dev server

## 📝 Catatan Implementasi

1. **Mock Data**: Menggunakan data hardcoded di `/constants/mockData.js` untuk simulasi API
2. **State Management**: Context API untuk global state (Auth)
3. **Styling**: Tailwind CSS dengan custom theme colors
4. **Form Validation**: Custom validators di `/utils/validators.js`

---

**Dibuat untuk webinar**: Perbedaan Layered-First vs Feature-First Architecture
