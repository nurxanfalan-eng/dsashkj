# Crepes – 50 Qəpik Lənkəran 🥞

Tam statik veb sayt (HTML + CSS + JS). Heç bir backend, Node.js və ya server lazım deyil.  
Render.com **Static Site** və ya GitHub Pages-də birbaşa deploy olunur.

## Bölmələr
- **Haqqında** – Əlaqə, ünvan, Instagram, iş saatları
- **Menyu** – Şirin kreplər, doyumlu kreplər, içkilər (kategoriya tabları)
- **Qaleriya** – Şəkillər
- **Rezervasiya** – WhatsApp-a avtomatik mesaj
- **Sifariş Et** – Konum ilə birlikdə WhatsApp-a mesaj
- **FAQ** – Tez-tez verilən suallar

## Developer üçün məlumat
Bütün məzmun `app.js` faylındadır:
- `SETTINGS` – telefon, ünvan, Instagram
- `MENU_DATA` – məhsullar (şirin, doyumlu, içki)
- `GALLERY_IMAGES` – qaleriya şəkilləri
- `FAQ_DATA` – suallar

## Deploy (Render.com Static Site)
1. GitHub repo-na push edin
2. Render.com → New → Static Site
3. Root directory: `/` (repository kökü)
4. Build command: boş buraxın
5. Publish directory: `.`
