/* ============================================================
   CREPES – 50 Qəpik Lənkəran
   app.js  –  Developer Notes:
   
   📌 MƏHSULLAR ƏLAVƏ / DƏYİŞ:
      Aşağıda `MENU_DATA` obyektini tapın.
      Hər məhsulun quruluşu:
      {
        id: unikal rəqəm,
        name: "məhsul adı",
        ingredients: "tərkib",
        price: "5,99 ₼",
        popular: true/false,
        image: "fayl_adı.jpg"  ← public/images/ qovluğunda olmalı
                                  və ya tam URL
      }

   📌 KATEQORİYALAR:
      sweet   = Şirin Kreplər
      savory  = Doyumlu Kreplər
      drinks  = İçkilər

   📌 QALERİYA:
      Aşağıda `GALLERY_IMAGES` massivini tapın.
      Şəkil adı və ya URL əlavə edin.

   📌 FAQ:
      Aşağıda `FAQ_DATA` massivini tapın.

   📌 ÜMUMİ MƏLUMATLAR (telefon, ünvan, insta):
      `SETTINGS` obyektini tapın.
   ============================================================ */

/* ============================================================
   SETTINGS – Ümumi məlumatlar
   ============================================================ */
const SETTINGS = {
  phone_whatsapp: "994502531989",       // Əlaqə nömrəsi (ölkə kodu ilə, +'siz)
  order_whatsapp: "994559406018",       // Sifariş / Rezervasiya mesajları gedən nömrə
  instagram_url: "https://www.instagram.com/50qepikzeytun_lenkeran?igsh=MTN1NTV5N291NGlucQ==",
  maps_url: "https://maps.app.goo.gl/KxRhchVD7wBTEM1b9",
  working_hours: "Hər gün: 09:00 – 22:00",
  name: "50 Qəpik Lənkəran"
};

/* ============================================================
   MENU_DATA – Bütün məhsullar
   ============================================================ */
const MENU_DATA = {
  sweet: [
    {
      id: 1,
      name: "\"Crepes\" Bounty® ilə",
      ingredients: "Kokos, qaymaq, qatılaşdırılmış süd",
      price: "5,99 ₼",
      popular: true,
      image: "https://www.genspark.ai/api/files/s/v5z7Ka6k"
    },
    {
      id: 2,
      name: "\"Crepes\" Nutella® ilə",
      ingredients: "Nutella®",
      price: "5,99 ₼",
      popular: true,
      image: "https://www.genspark.ai/api/files/s/lyoYzLl0"
    },
    {
      id: 3,
      name: "\"Crepes\" Snickers® ilə",
      ingredients: "Karamel, Araxis (fıstıq), Nutella®",
      price: "5,99 ₼",
      popular: true,
      image: "https://www.genspark.ai/api/files/s/pR0c0FPm"
    },
    {
      id: 4,
      name: "\"Crepes\" Banan Qaymaq ilə",
      ingredients: "Banan, qaymaq, qatılaşdırılmış süd",
      price: "5,99 ₼",
      popular: true,
      image: "https://www.genspark.ai/api/files/s/pR0c0FPm"
    },
    {
      id: 5,
      name: "\"Crepes\" Banan Qaymaq və Nutella® ilə",
      ingredients: "Banan, qaymaq, Nutella®",
      price: "5,99 ₼",
      popular: true,
      image: "https://www.genspark.ai/api/files/s/lyoYzLl0"
    },
    {
      id: 6,
      name: "\"Crepes\" Giləmeyvə ilə",
      ingredients: "Çiyələk",
      price: "5,99 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/pR0c0FPm"
    },
    {
      id: 7,
      name: "\"Crepes\" Ştrudel ilə",
      ingredients: "Alma, karamel, darçın",
      price: "5,99 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/dDUE5FNX"
    },
    {
      id: 8,
      name: "\"Crepes\" Duzlu Karamel ilə",
      ingredients: "Duzlu karamel",
      price: "5,99 ₼",
      popular: false,
      image: ""
    },
    {
      id: 9,
      name: "\"Crepes\" Fıstıq və Nutella® ilə",
      ingredients: "Fıstıq, Nutella®",
      price: "6,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 10,
      name: "\"Crepes\" Doble Nutella® və Banan Qaymaq ilə",
      ingredients: "Qoşa Nutella®, banan, qaymaq",
      price: "6,00 ₼",
      popular: false,
      image: ""
    }
  ],
  savory: [
    {
      id: 101,
      name: "\"Crepes\" Blindoq",
      ingredients: "Sosis, holland pendiri",
      price: "5,99 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/1AyZhrGV"
    },
    {
      id: 102,
      name: "\"Crepes\" Julyen ilə",
      ingredients: "Göbələk, qaymaq, holland pendiri",
      price: "11,49 ₼",
      popular: true,
      image: "https://www.genspark.ai/api/files/s/1AyZhrGV"
    },
    {
      id: 103,
      name: "\"Crepes\" Şirin və Turş Sousda Toyuq ilə",
      ingredients: "Toyuq, şirin və turş sousu, holland pendiri",
      price: "11,49 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/dDUE5FNX"
    },
    {
      id: 104,
      name: "\"Crepes\" Ədviyyatlı Toyuq Tərəvəz ilə",
      ingredients: "Toyuq əti, ədviyyatlı sous, mangal salatı, holland pendiri",
      price: "11,49 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/1AyZhrGV"
    },
    {
      id: 105,
      name: "\"Crepes\" Pendir ilə",
      ingredients: "Holland pendiri",
      price: "5,99 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/nzkvjpKs"
    },
    {
      id: 106,
      name: "\"Crepes\" Kartof Əzməsi ilə",
      ingredients: "Kartof püre",
      price: "5,99 ₼",
      popular: false,
      image: ""
    },
    {
      id: 107,
      name: "\"Crepes\" Ət və Pendir ilə",
      ingredients: "Ət, holland pendiri",
      price: "8,00 ₼",
      popular: false,
      image: ""
    }
  ],
  drinks: [
    {
      id: 201,
      name: "Coca-Cola® 500 ml",
      ingredients: "Qazlı içki",
      price: "2,99 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/nzkvjpKs"
    },
    {
      id: 202,
      name: "Fanta® 500 ml",
      ingredients: "Qazlı meyvə içkisi",
      price: "2,99 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/nzkvjpKs"
    },
    {
      id: 203,
      name: "Sprite® 500 ml",
      ingredients: "Qazlı içki, limon-laym",
      price: "2,99 ₼",
      popular: false,
      image: "https://www.genspark.ai/api/files/s/nzkvjpKs"
    },
    {
      id: 204,
      name: "Ayran",
      ingredients: "Ağ ayran",
      price: "1,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 205,
      name: "Su",
      ingredients: "Mənbə suyu",
      price: "1,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 206,
      name: "Bizon",
      ingredients: "Enerji içkisi",
      price: "2,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 207,
      name: "Morse",
      ingredients: "Meyvə içkisi",
      price: "2,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 208,
      name: "Cappy",
      ingredients: "Meyvə şirəsi",
      price: "2,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 209,
      name: "Fuse Tea",
      ingredients: "Meyvəli çay içkisi",
      price: "2,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 210,
      name: "Çay",
      ingredients: "İsti qara çay",
      price: "1,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 211,
      name: "Latte",
      ingredients: "Espresso, süd",
      price: "2,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 212,
      name: "Cappuccino",
      ingredients: "Espresso, süd köpüyü",
      price: "2,00 ₼",
      popular: false,
      image: ""
    },
    {
      id: 213,
      name: "İsti Şokolad",
      ingredients: "Şokolad, isti süd",
      price: "2,00 ₼",
      popular: false,
      image: ""
    }
  ]
};

/* ============================================================
   GALLERY_IMAGES – Qaleriya şəkilləri
   URL-ləri dəyişin və ya yeni əlavə edin
   ============================================================ */
const GALLERY_IMAGES = [
  { src: "https://www.genspark.ai/api/files/s/v5z7Ka6k",  alt: "Crepes Bounty" },
  { src: "https://www.genspark.ai/api/files/s/pR0c0FPm",  alt: "Şirin Kreplər" },
  { src: "https://www.genspark.ai/api/files/s/1AyZhrGV",  alt: "Doyumlu Kreplər" },
  { src: "https://www.genspark.ai/api/files/s/nzkvjpKs",  alt: "İçkilər" },
  { src: "https://www.genspark.ai/api/files/s/lyoYzLl0",  alt: "Ən çox sifariş olunanlar" },
  { src: "https://www.genspark.ai/api/files/s/dDUE5FNX",  alt: "Menyu" },
  { src: "https://www.genspark.ai/api/files/s/ZH4M2p9f",  alt: "Qiymət siyahısı" },
  { src: "https://www.genspark.ai/api/files/s/cL0koHYo",  alt: "Crepes Logo" }
];

/* ============================================================
   FAQ_DATA – Tez-tez verilən suallar
   ============================================================ */
const FAQ_DATA = [
  {
    q: "Çatdırılma xidmətiniz var mı?",
    a: "Bəli, Lənkəran şəhəri daxilinde çatdırılma xidməti göstəririk. Sifariş bölməsindən sifariş edə bilərsiniz."
  },
  {
    q: "Rezervasiya necə edilir?",
    a: "Saytdakı Rezervasiya bölməsindən formu doldurun və WhatsApp vasitəsilə bizə göndərin. Ən qısa zamanda əlaqə saxlayacağıq."
  },
  {
    q: "Minimum sifariş məbləği varmı?",
    a: "Çatdırılma üçün minimum sifariş məbləği tətbiq oluna bilər. Ətraflı məlumat üçün bizimlə əlaqə saxlayın: +994 50 253 19 89."
  },
  {
    q: "İş saatlarınız nədir?",
    a: "Biz hər gün saat 09:00-dan 22:00-dək açığıq."
  },
  {
    q: "Allergiya məlumatı verirsinizmi?",
    a: "Hər bir məhsulun tərkibini menyu bölməsindən görə bilərsiniz. Xüsusi allergiyalarınız üçün bizimlə əvvəlcədən əlaqə saxlayın."
  },
  {
    q: "Qruplar üçün öncədan sifariş mümkündürmü?",
    a: "Bəli, 5 və daha çox nəfər üçün əvvəlcədən rezervasiya etməyinizi tövsiyyə edirik. Rezervasiya bölməsindən müraciət edə bilərsiniz."
  },
  {
    q: "Məhsullar hazır qablaşdırmaya verilirmi?",
    a: "Bəli, bütün məhsullarımız qablaşdırılmış şəkildə verilir. Hədiyyə qablaşdırma üçün əvvəlcədən bizimlə əlaqə saxlayın."
  }
];

/* ============================================================
   INIT – Səhifə yükləndikdə işə düş
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderGallery();
  renderFAQ();
  initBurger();
  initHeaderScroll();
});

/* ============================================================
   BURGER MENU
   ============================================================ */
function initBurger() {
  const burger = document.getElementById("burger");
  const nav    = document.getElementById("nav");
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    nav.classList.toggle("nav-open");
  });
}

function closeNav() {
  document.getElementById("burger").classList.remove("open");
  document.getElementById("nav").classList.remove("nav-open");
}

/* ============================================================
   HEADER SCROLL SHRINK
   ============================================================ */
function initHeaderScroll() {
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 10
      ? "0 4px 20px rgba(0,0,0,0.25)"
      : "0 2px 12px rgba(0,0,0,0.18)";
  }, { passive: true });
}

/* ============================================================
   MENU RENDER
   ============================================================ */
function renderMenu() {
  ["sweet", "savory", "drinks"].forEach(cat => {
    const grid = document.getElementById("cat-" + cat);
    if (!grid) return;
    grid.innerHTML = "";
    (MENU_DATA[cat] || []).forEach(item => {
      grid.appendChild(createMenuCard(item));
    });
  });
}

function createMenuCard(item) {
  const card = document.createElement("div");
  card.className = "menu-card";
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", item.name);
  card.addEventListener("click", () => openModal(item));

  let imgHTML = "";
  if (item.image) {
    imgHTML = `<img class="menu-card-img" src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.parentNode.replaceChild(placeholderImg(), this)" />`;
  } else {
    imgHTML = `<div class="menu-card-img placeholder"><i class="fas fa-utensils"></i></div>`;
  }

  card.innerHTML = `
    ${imgHTML}
    <div class="menu-card-body">
      <div class="menu-card-name">${item.name}</div>
      <div class="menu-card-price">${item.price}</div>
      ${item.popular ? '<span class="badge-popular">⭐ Populyar</span>' : ""}
    </div>
  `;
  return card;
}

function placeholderImg() {
  const div = document.createElement("div");
  div.className = "menu-card-img placeholder";
  div.innerHTML = '<i class="fas fa-utensils"></i>';
  return div;
}

/* ============================================================
   CATEGORY TABS
   ============================================================ */
function showCat(cat) {
  document.querySelectorAll(".cat-tab").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".menu-grid").forEach(g  => g.classList.remove("active-cat"));

  const targetBtn = document.querySelector(`.cat-tab[onclick="showCat('${cat}')"]`);
  const targetGrid = document.getElementById("cat-" + cat);
  if (targetBtn)  targetBtn.classList.add("active");
  if (targetGrid) targetGrid.classList.add("active-cat");
}

/* ============================================================
   PRODUCT MODAL
   ============================================================ */
function openModal(item) {
  const modal = document.getElementById("modal");
  document.getElementById("modal-name").textContent        = item.name;
  document.getElementById("modal-ingredients").textContent = "🧾 Tərkib: " + item.ingredients;
  document.getElementById("modal-price").textContent       = item.price;
  const img = document.getElementById("modal-img");
  if (item.image) {
    img.src  = item.image;
    img.alt  = item.name;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal(e) {
  if (e.target === document.getElementById("modal")) closeModalBtn();
}

function closeModalBtn() {
  document.getElementById("modal").classList.remove("show");
  document.body.style.overflow = "";
}

/* ============================================================
   GALLERY RENDER
   ============================================================ */
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  GALLERY_IMAGES.forEach(img => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.innerHTML = `<img src="${img.src}" alt="${img.alt}" loading="lazy" />`;
    item.addEventListener("click", () => openLightbox(img.src, img.alt));
    grid.appendChild(item);
  });
}

function openLightbox(src, alt) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-img").alt = alt;
  lb.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("show");
  document.body.style.overflow = "";
}

/* ============================================================
   FAQ RENDER
   ============================================================ */
function renderFAQ() {
  const list = document.getElementById("faqList");
  if (!list) return;
  FAQ_DATA.forEach(faq => {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `
      <div class="faq-q">
        <span>${faq.q}</span>
        <i class="fas fa-chevron-down"></i>
      </div>
      <div class="faq-a">${faq.a}</div>
    `;
    item.querySelector(".faq-q").addEventListener("click", () => {
      item.classList.toggle("open");
    });
    list.appendChild(item);
  });
}

/* ============================================================
   RESERVATION FORM → WhatsApp
   ============================================================ */
function submitReservation(e) {
  e.preventDefault();
  const name    = document.getElementById("r-name").value.trim();
  const phone   = document.getElementById("r-phone").value.trim();
  const persons = document.getElementById("r-persons").value;
  const date    = document.getElementById("r-date").value;
  const note    = document.getElementById("r-note").value.trim();

  if (!name || !phone || !persons) {
    showToast("Zəhmət olmasa, məcburi sahələri doldurun.");
    return;
  }

  let msg = `🪑 *YENİ REZERVASİYA*\n\n`;
  msg += `👤 Ad: ${name}\n`;
  msg += `📞 Telefon: ${phone}\n`;
  msg += `👥 Nəfər sayı: ${persons}\n`;
  if (date)  msg += `📅 Tarix/Saat: ${formatDateTime(date)}\n`;
  if (note)  msg += `📝 Qeyd: ${note}\n`;
  msg += `\n_Crepes – 50 Qəpik Lənkəran_`;

  openWhatsApp(SETTINGS.order_whatsapp, msg);
  document.getElementById("reserveForm").reset();
  showToast("Rezervasiya WhatsApp-a göndərildi! ✅");
}

/* ============================================================
   ORDER FORM → WhatsApp
   ============================================================ */
function submitOrder(e) {
  e.preventDefault();
  const name     = document.getElementById("o-name").value.trim();
  const phone    = document.getElementById("o-phone").value.trim();
  const order    = document.getElementById("o-order").value.trim();
  const location = document.getElementById("o-location").value.trim();
  const note     = document.getElementById("o-note").value.trim();

  if (!name || !phone || !order) {
    showToast("Zəhmət olmasa, məcburi sahələri doldurun.");
    return;
  }

  let msg = `🛵 *YENİ SİFARİŞ*\n\n`;
  msg += `👤 Ad: ${name}\n`;
  msg += `📞 Telefon: ${phone}\n`;
  msg += `🍽️ Sifariş: ${order}\n`;
  if (location) msg += `📍 Konum: ${location}\n`;
  if (note)     msg += `📝 Qeyd: ${note}\n`;
  msg += `\n_Crepes – 50 Qəpik Lənkəran_`;

  openWhatsApp(SETTINGS.order_whatsapp, msg);
  document.getElementById("orderForm").reset();
  document.getElementById("o-location").value = "";
  showToast("Sifarişiniz WhatsApp-a göndərildi! ✅");
}

/* ============================================================
   GEOLOCATION
   ============================================================ */
function getLocation() {
  const status = document.getElementById("loc-status");
  const input  = document.getElementById("o-location");
  if (!navigator.geolocation) {
    status.textContent = "Cihazınız konumu dəstəkləmir.";
    return;
  }
  status.textContent = "Konum alınır...";
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude.toFixed(6);
      const lon = pos.coords.longitude.toFixed(6);
      input.value  = `https://maps.google.com/?q=${lat},${lon}`;
      status.textContent = "Konum uğurla alındı ✅";
    },
    () => {
      status.textContent = "Konuma icazə verilmədi. Ünvanı əl ilə daxil edin.";
      input.removeAttribute("readonly");
      input.placeholder = "Ünvanınızı yazın...";
    }
  );
}

/* ============================================================
   HELPERS
   ============================================================ */
function openWhatsApp(number, message) {
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function formatDateTime(val) {
  if (!val) return "";
  try {
    const d = new Date(val);
    return d.toLocaleString("az-AZ", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch { return val; }
}

let toastTimer;
function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ============================================================
   SCROLL UTIL
   ============================================================ */
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

/* ============================================================
   ESC KEY closes modals
   ============================================================ */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModalBtn();
    closeLightbox();
  }
});
