# 🍏 OLMOS FRUIT & VEG — Premium Online Grocery Store

Zamonaviy, to'liq funksional va professional elektron tijorat veb-sayti. O'zbekiston bozoriga moslashtirilgan bo'lib, eng yangi va sara mevalar, sabzavotlar, ko'katlar hamda tabiiy mahsulotlarni onlayn xarid qilish uchun mo'ljallangan.

---

## 🎨 Brend Identifikatsiyasi va Dizayn

- **Brend nomi**: OLMOS FRUIT & VEG
- **Asosiy rang (Primary Green)**: `#075B2A`
- **Och orqa fon (Aqua / Light Background)**: `#F1F7E5`
- **Qorong'i fon (Dark Mode Background)**: `#101A14`
- **Urg'u rangi (Accent Green)**: `#35A853`
- **Yorug' va Tungi rejim**: Smooth CSS transitions orqali rejimlar almashishi
- **Ko'p tilli qo'llab-quvvatlash**: O'zbekcha (asosiy), Inglizcha, Ruscha

---

## 🚀 Texnologiyalar Steki

- **Frontend**: React 18 (Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **Ikonkalar**: Lucide React
- **Animatsiyalar & Bayram effektlari**: Tailwind CSS Transitions + Canvas Confetti
- **Ma'lumotlar bazasi va Real-time sinxronizatsiya**: 
  - Cross-tab & Multi-window Real-time Sync (`BroadcastChannel`)
  - Firebase Firestore & Supabase integratsiyasi uchun tayyor arxitektura (`src/services/firebase.js` & `src/services/supabase.js`)
  - Persistent Local Storage keshlashtirish

---

## 🌟 Asosiy Imkoniyatlar va Sahifalar

### 1. Bosh Sahifa (Homepage)
- Zamonaviy **Navbar**: Brend logotipi, navigatsiya havolalari, jonli qidiruv takliflari, til tanlash, qorong'i/yorug' rejim tugmasi, savat va profil tugmalari.
- **Hero Showcase**: Jonli meva-sabzavotlar kompozitsiyasi, "Xarid qilish" va "Mahsulotlarni ko'rish" tugmalari, 2 soatda yetkazish kafolati.
- **Kategoriyalar**: Mevalar, Sabzavotlar, Organik mahsulotlar, Mavsumiy ne'matlar.
- **Eng Mashhur Mahsulotlar**: "TOP" nishoni, sevimli (wishlist) tugmasi, narxlar so'mda (UZS / kg), savatga bir klikda qo'shish.
- **Nega aynan biz?**: 100% sara mahsulotlar, tez yetkazib berish, qulay to'lov, 24/7 xizmat.
- **Maxsus Takliflar & Aksiya bannerlari**.
- **Mijozlar Fikrlari & Sharhlar**.
- **Obuna bo'lish (Newsletter)**.
- **Mukammal Footer**: To'lov tizimlari (Click, Payme, Uzum Pay, Naqd), ish vaqti va manzillar.

### 2. Mahsulotlar Katalogi (`/products`)
- Kategoriya teglari orqali saralash.
- Dinamik narx slayderi (5 000 UZS dan 150 000 UZS gacha).
- Saralash: Eng mashhur, Narx: arzondan qimmatga, Narx: qimmatdan arzonga, Yuqori baholangan.
- Real vaqtda matnli qidiruv.
- Faqat sotuvda mavjud bo'lgan mahsulotlarni filtrlash.

### 3. Savat Tizimi (`CartDrawer` & `/cart`)
- O'ng tomondan chiquvchi qulay drawer panel + to'liq sahifa ko'rinishi.
- Miqdorni oshirish/kamaytirish (`+` / `-`).
- Mahsulotni savatdan o'chirish.
- Yetkazib berish narxini hisoblash (100 000 UZS dan oshganda Bepul yetkazish).
- Promokod tizimi (masalan: `OLMOS10` - 10% chegirma, `OLMOS20` - 20% chegirma).

### 4. Buyurtmani Rasmiylashtirish (`/checkout`)
- 3 bosqichli vizual jarayon:
  1. **Ma'lumotlar**: Qabul qiluvchi ismi, telefon raqami (+998), shahar tumani, aniq manzil va qo'shimcha izohlar.
  2. **To'lov usuli**: Naqd to'lov, Click, Payme, Uzum Pay.
  3. **Tasdiqlash**: Buyurtma tarkibi va jami hisob-kitobni tekshirish.
- Muvaffaqiyatli buyurtma yaratilganda confetti effekti bilan tasdiqlash sahifasiga yo'naltirish.

### 5. Buyurtma Kuzatish (`/track` & `/order/:id`)
- Buyurtma ID bo'yicha qidiruv (masalan: `#ORD-1001`).
- 4 bosqichli real vaqtli grafik stepper:
  1. Buyurtma qabul qilindi
  2. Tayyorlanmoqda / qadoqlanmoqda
  3. Kuryer yo'lda (Yetkazilmoqda)
  4. Yetkazildi
- Kuryer ismi, transport ma'lumoti va bog'lanish telefoni.

### 6. Admin Boshqaruv Paneli (`/admin`)
- Xavfsiz avtorizatsiya va 1-klikli tezkor kirish.
- **Statistika Ko'rsatkichlari (KPIs)**:
  - Jami Buyurtmalar
  - Jami Daromad
  - Mahsulotlar soni
  - Kutilayotgan buyurtmalar
- **Savdo Statistikasi**: Interaktiv grafik vizualizatsiyasi.
- **Mahsulotlar Boshqaruvi**: Yangi mahsulot qo'shish, narx va rasmlarni tahrirlash, o'chirish, ombor qoldig'ini o'zgartirish.
- **Buyurtmalar Boshqaruvi**: Buyurtmalar ro'yxati, mijoz ma'lumotlari, real vaqtda holatni o'zgartirish (Pending -> Confirmed -> Preparing -> Delivering -> Delivered -> Cancelled).
- **Mijozlar Boshqaruvi**: Mijozlar buyurtmalari statistikasi.
- **Tizim Sozlamalari**: Yetkazib berish narxi, bepul yetkazish chegarasi, aloqa ma'lumotlari va bazani tiklash (Reset Seed).

---

## 💻 Loyihani Ishga Tushirish

```bash
# Kutubxonalarni o'rnatish
npm install

# Dasturchi rejimida ishga tushirish (Local Dev Server)
npm run dev

# Ishlab chiqarish uchun build qilish
npm run build
```

---

## 🔐 Sinov Uchun Akkauntlar

- **Xaridor**: `oltinbek@gmail.com` (yoki Profil sahifasidagi "Xaridor sifatida" tugmasi)
- **Administrator**: `admin@olmos.uz` / Parol: `admin123` (yoki `/admin` sahifasidagi "Admin sifatida kirish" tugmasi)
