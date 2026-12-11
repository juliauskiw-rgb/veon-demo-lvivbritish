// All facts come from veon/client.json (ids in comments). Nothing here is invented.

export interface Phone { label: string; display: string; href: string; }

const tel = (display: string): string => `tel:${display.replace(/[^\d+]/g, "")}`;
const phone = (label: string, display: string): Phone => ({ label, display, href: tel(display) });

// company.contacts.phones, C-044, C-005, C-033
export const phones = {
  main: phone("Навчання і вступ", "+380 96 625 11 33"),
  online: phone("Онлайн-школа", "+380 98 355 08 53"),
  charity: phone("Благодійна програма", "+380 99 004 71 77"),
  pool: phone("Басейн", "+380 96 625 11 22"),
  camp: phone("Літній табір", "+380 50 370 29 47"),
  cafe: phone("Шкільне кафе", "+380 67 667 4524"),
};

// company.contacts.emails
export const emails = {
  info: "info@lvivbritish.school",
  apply: "apply@lvivbritish.school",
};

// company.contacts.messengers[0]
export const telegram = "https://t.me/lviv_British_school";

// company.contacts.addresses[0], C-002
export const address = {
  full: "79057, м. Львів, вул. Генерала Чупринки, 130",
  street: "вул. Генерала Чупринки,\u00a0130",
  city: "79057, м. Львів",
  short: "Чупринки, 130",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вулиця Генерала Чупринки 130, Львів, 79057"),
};

export const legalName = "Приватний заклад освіти «Міжнародна школа Львів брітіш скул»"; // C-002
export const hours = "Повний навчальний день 08:00–19:00"; // company.contacts.hours[0]

// socials[] with status confirmed only
export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/lviv.british.school/" },
  { name: "Facebook", url: "https://www.facebook.com/lviv.british.school" },
  { name: "TikTok", url: "https://www.tiktok.com/@lvivbritishschool" },
  { name: "YouTube", url: "https://www.youtube.com/@LvivBritishSchool" },
];

// C-032: 8 bus routes
export const routes = [
  "Брюховичі",
  "Винники",
  "Галицьке перехрестя",
  "Малечковичі",
  "Пасіки-Зубрицькі",
  "Сокільники",
  "Рудне",
  "Рясне-Руське",
];

export const nav = [
  { href: "#programs", label: "Програми" },
  { href: "#curriculum", label: "Навчання" },
  { href: "#day", label: "День і кампус" },
  { href: "#admission", label: "Вступ" },
  { href: "#support", label: "Гранти" },
  { href: "#contacts", label: "Контакти" },
];

export const NOTE = "Розділ у розробці";

// Keep number ranges like «1–4» on one line (word joiners around the en dash).
export const nb = (s: string): string => s.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2");
