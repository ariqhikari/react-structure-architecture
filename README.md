# CampusEvent - Architecture Comparison

Proyek demo untuk webinar tentang **Layered-First vs Feature-First Architecture** dalam React.

Project ini berisi dua implementasi identik dari aplikasi CampusEvent menggunakan arsitektur yang berbeda untuk mendemonstrasikan perbedaan, kelebihan, dan kekurangan masing-masing approach.

## 📚 Studi Kasus: CampusEvent

Platform manajemen acara kampus dengan 3 modul utama:

1. **Auth Module** - Login, Register, dan Protected Routes
2. **Event Discovery** - Browse, search, filter events kampus
3. **Ticketing** - Ticket history dan management

## 🏗️ Dua Arsitektur

### 1. [Layered-First Architecture](./layered-first)

Organisasi berdasarkan **layer teknis** (components, services, hooks, etc.)

```
layered-first/
└── src/
    ├── components/     # Semua UI components
    ├── pages/          # Route components
    ├── services/       # API calls & business logic
    ├── hooks/          # Custom hooks
    ├── contexts/       # React contexts
    ├── utils/          # Helper functions
    ├── constants/      # Constants & mock data
    └── router/         # Routing config
```

**Cocok untuk**: Small-medium apps, rapid prototyping, small teams

[➡️ Lihat detail lengkap](./layered-first/README.md)

---

### 2. [Feature-First Architecture](./feature-first)

Organisasi berdasarkan **domain bisnis** (auth, events, tickets)

```
feature-first/
└── src/
    ├── features/       # Business features
    │   ├── auth/       # Everything auth-related
    │   ├── events/     # Everything events-related
    │   └── tickets/    # Everything tickets-related
    ├── shared/         # Truly shared resources
    └── app/            # App-level setup
```

**Cocok untuk**: Medium-large apps, multiple teams, long-term maintenance

[➡️ Lihat detail lengkap](./feature-first/README.md)

---

## 🎯 Perbandingan Singkat

| Kriteria               | Layered-First              | Feature-First                        |
| ---------------------- | -------------------------- | ------------------------------------ |
| **Organisasi**         | By technical concern       | By business domain                   |
| **Folder Structure**   | `/components`, `/services` | `/features/auth`, `/features/events` |
| **Scalability**        | ⭐⭐⭐                     | ⭐⭐⭐⭐⭐                           |
| **Learning Curve**     | ⭐⭐⭐⭐⭐ Easy            | ⭐⭐⭐ Medium                        |
| **Team Collaboration** | ⚠️ Conflicts frequent      | ✅ Clear ownership                   |
| **Code Reusability**   | ⭐⭐⭐⭐⭐ Very easy       | ⭐⭐⭐ Need exports                  |
| **Encapsulation**      | ⭐⭐ Weak                  | ⭐⭐⭐⭐⭐ Strong                    |
| **Best For**           | Small teams, prototypes    | Large teams, enterprise              |

## 🚀 Quick Start

### Setup Layered-First

```bash
cd layered-first
npm install
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173)

### Setup Feature-First

```bash
cd feature-first
npm install
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173)

### Demo Credentials

Untuk login di kedua project:

- **Email**: `john@campus.edu`
- **Password**: `password123`

## 📖 Panduan Eksplorasi

### Skenario 1: Mencari Kode Auth

**Layered-First**:

- LoginForm → `/src/components/LoginForm.jsx`
- authService → `/src/services/authService.js`
- useAuth → `/src/hooks/useAuth.js`
- AuthContext → `/src/contexts/AuthContext.jsx`

**Feature-First**:

- Semua ada di → `/src/features/auth/*`

### Skenario 2: Menambah Feature Baru (Payment)

**Layered-First**:

1. Tambah PaymentForm di `/components`
2. Tambah paymentService di `/services`
3. Tambah usePayment di `/hooks`
4. Tambah PaymentPage di `/pages`
5. Update router

**Feature-First**:

1. Buat `/features/payment` dengan struktur lengkap
2. Export via `/features/payment/index.js`
3. Import di router

### Skenario 3: Team Collaboration

**Layered-First**:

- Developer A: Working on Events → Edit `/components`, `/services`, `/pages`
- Developer B: Working on Tickets → Edit `/components`, `/services`, `/pages`
- ⚠️ **Git Conflicts** di folder yang sama

**Feature-First**:

- Developer A: Working on Events → Edit `/features/events`
- Developer B: Working on Tickets → Edit `/features/tickets`
- ✅ **No Conflicts** - Different folders

## 🎓 Learning Points

### Kapan Gunakan Layered-First?

✅ **Gunakan jika:**

- Team kecil (1-5 developers)
- Project sederhana-menengah
- Rapid prototyping
- Budget atau timeline terbatas
- Team familiar dengan entire codebase

❌ **Jangan gunakan jika:**

- Project akan scale besar
- Multiple teams
- Complex business domains
- Rencana microservices

### Kapan Gunakan Feature-First?

✅ **Gunakan jika:**

- Team besar (5+ developers)
- Project medium-large
- Long-term maintenance
- Multiple teams/feature ownership
- Complex business logic
- Possible microservices extraction

❌ **Jangan gunakan jika:**

- Simple CRUD app
- Solo developer
- Quick prototype/MVP
- Budget terbatas untuk setup

## 🛠️ Tech Stack

Kedua project menggunakan stack yang sama:

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **Vite** - Build tool & dev server

## 📂 Project Structure

```
react-pabcl/
├── layered-first/      # Layered architecture implementation
├── feature-first/      # Feature architecture implementation
└── README.md          # This file
```

## 💡 Tips untuk Webinar

### Demo Flow Suggestion:

1. **Intro (5 min)**: Show both folder structures side by side
2. **Layered-First Demo (15 min)**:
   - Browse code structure
   - Show how to find auth-related code
   - Add a simple feature (show jumping folders)
3. **Feature-First Demo (15 min)**:
   - Browse code structure
   - Show co-location benefits
   - Add same feature (show contained changes)
4. **Comparison (10 min)**:
   - Git workflow differences
   - Team collaboration scenarios
   - Scaling considerations
5. **Q&A (15 min)**

### Key Points to Emphasize:

1. **Tidak ada yang benar/salah** - Both have use cases
2. **Context matters** - Team size, project size, timeline
3. **Can evolve** - Start with layered, migrate to feature-based
4. **Hybrid approach** - Possible to mix both

## 📚 Resources

- [Feature-Sliced Design](https://feature-sliced.design/)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [React Architecture Best Practices](https://react.dev/learn/thinking-in-react)

## 🤝 Contributing

Project ini dibuat untuk tujuan edukasi. Feel free to:

- Clone dan experiment
- Suggest improvements
- Share dengan komunitas

## 📄 License

MIT License - Feel free to use for learning purposes

---

**Happy Learning! 🚀**

Untuk pertanyaan atau diskusi lebih lanjut, silakan buka issue atau hubungi maintainer.
