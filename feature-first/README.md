# CampusEvent - Feature-First Architecture

Platform manajemen acara kampus yang dibangun dengan **Feature-First Architecture** (arsitektur berbasis domain bisnis).

## 🏗️ Arsitektur: Feature-First

Feature-First Architecture mengorganisir kode berdasarkan **domain bisnis** atau **fitur aplikasi**. Setiap feature adalah modul yang self-contained dengan semua yang dibutuhkan di dalamnya.

### Struktur Folder

```
src/
├── features/                # Business features
│   ├── auth/               # Authentication feature
│   │   ├── components/     # Login/Register forms
│   │   ├── hooks/          # useAuth hook
│   │   ├── services/       # authService
│   │   ├── utils/          # validators
│   │   ├── pages/          # Login/Register pages
│   │   ├── context/        # AuthContext
│   │   └── index.js        # Public API exports
│   ├── events/             # Events discovery feature
│   │   ├── components/     # EventCard, EventList, etc
│   │   ├── hooks/          # useEvents, useEventDetail
│   │   ├── services/       # eventService, mockData
│   │   ├── pages/          # EventsPage, EventDetailPage
│   │   └── index.js        # Public API exports
│   └── tickets/            # Ticketing feature
│       ├── components/     # TicketItem, TicketList
│       ├── hooks/          # useTickets
│       ├── services/       # ticketService
│       ├── pages/          # TicketHistoryPage
│       └── index.js        # Public API exports
├── shared/                 # Truly shared resources
│   ├── components/         # Button, Input, Card
│   ├── hooks/              # useLocalStorage
│   └── utils/              # dateFormatter
└── app/                    # Application setup
    ├── routes/             # AppRouter, ProtectedRoute
    ├── providers/          # AppProviders
    └── layouts/            # Header, Footer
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

## 🎯 Keunggulan Feature-First Architecture

### ✅ Kelebihan

1. **Excellent Scalability**
   - Mudah menambah fitur baru tanpa mengubah yang lain
   - Setiap feature module independent

2. **Clear Ownership**
   - Tim/developer bisa "own" satu feature
   - Lebih mudah assign task dan responsibility

3. **Better Encapsulation**
   - Feature hanya expose API yang diperlukan via `index.js`
   - Internal implementation tersembunyi

4. **Easier to Extract**
   - Fitur bisa dipisah jadi microservice dengan mudah
   - Modular dan loosely coupled

5. **Reduced Merge Conflicts**
   - Developer kerja di folder feature berbeda
   - Git conflicts lebih jarang

6. **Co-location Benefits**
   - Semua file terkait satu fitur ada di satu tempat
   - Tidak perlu "jump around" antar folder

### ⚠️ Kekurangan

1. **Steeper Learning Curve**
   - Butuh pemahaman tentang public API pattern
   - Perlu discipline untuk maintain boundaries

2. **Potential Code Duplication**
   - Kadang ada kode mirip di beberapa feature
   - Perlu careful planning untuk shared components

3. **Over-engineering for Small Apps**
   - Terlalu complex untuk project kecil
   - Lebih cocok untuk medium-large apps

4. **Import Path Complexity**
   - Import dari feature lain harus via public API
   - Bisa panjang: `../../features/auth`

## 📊 Kapan Menggunakan Feature-First?

Gunakan feature-first jika:

- ✅ Tim besar (5+ developers)
- ✅ Aplikasi medium-large dengan banyak fitur
- ✅ Rencana scale dan maintain jangka panjang
- ✅ Multiple teams working on different features
- ✅ Possible microservices extraction di masa depan

## 🔄 Perbandingan dengan Layered-First

Lihat project `layered-first/` untuk melihat implementasi yang sama dengan arsitektur berbeda.

| Aspek           | Feature-First              | Layered-First           |
| --------------- | -------------------------- | ----------------------- |
| Organisasi      | By business domain         | By technical concern    |
| Scalability     | Excellent untuk large apps | Baik untuk small-medium |
| Team Ownership  | Mudah (per feature)        | Sulit                   |
| Reusability     | Perlu export explicit      | Sangat mudah            |
| Learning Curve  | Medium                     | Mudah                   |
| File Navigation | By feature                 | By type                 |
| Encapsulation   | Strong (via index.js)      | Weak                    |
| Merge Conflicts | Jarang                     | Sering (same folders)   |

## 🛠️ Tech Stack

- **React 18** - UI Library
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool & dev server

## 📝 Catatan Implementasi

1. **Feature Module Pattern**:
   - Setiap feature export public API via `index.js`
   - Internal files tidak boleh di-import langsung dari luar feature

2. **Shared vs Feature-Specific**:
   - `shared/` hanya untuk truly generic components
   - Feature-specific code tetap di dalam feature

3. **Cross-Feature Dependencies**:
   - Import dari feature lain hanya via public API
   - Contoh: `import { useAuth } from '../../features/auth'`

4. **App Layer**:
   - `/app` untuk application-level setup
   - Routes, providers, dan layouts global

5. **Mock Data**:
   - Data mock berada di masing-masing feature service
   - Event data di `features/events/services`
   - Ticket data di `features/tickets/services`

## 🔍 Key Differences dari Layered-First

### 1. File Organization

- **Feature-First**: Semua file terkait Auth ada di `/features/auth`
- **Layered-First**: LoginForm di `/components`, authService di `/services`

### 2. Adding New Feature

- **Feature-First**: Buat folder baru di `/features`, minimal impact
- **Layered-First**: Tambah files di banyak folders berbeda

### 3. Finding Code

- **Feature-First**: "Cari semua tentang Auth" → buka `/features/auth`
- **Layered-First**: "Where's login service?" → buka `/services`

### 4. Public API Pattern

- **Feature-First**: `export { useAuth } from './hooks/useAuth'` di index.js
- **Layered-First**: Direct import dari file location

---

**Dibuat untuk webinar**: Perbedaan Layered-First vs Feature-First Architecture
