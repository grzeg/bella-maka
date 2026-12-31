export const site = {
  name: "Bella Mąka",
  city: "Brzeg Dolny",
  cityGenitive: "Brzegu Dolnego", // "z Brzegu Dolnego"
  cityLocative: "Brzegu Dolnym", // "w Brzegu Dolnym"
  url: "https://bellamaka.pl",
  description:
    "Pizzeria Bella Mąka w Brzegu Dolnym - pizza z pieca, szybki dowóz i wynos. Zamówienia online przez pyszne.pl.",
  phone: "+48 512 613 840",
  hours: [
    { days: "monSat", hours: "14:00 – 22:00" },
    { days: "sunday", hours: "13:00 – 20:00" },
  ],
  address: {
    street: "ul. Stanisława Wyspiańskiego 16/Lok. 6A",
    city: "Brzeg Dolny",
    postalCode: "56-120",
  },
  social: {
    facebook: "https://www.facebook.com/bellamakabrzegdolny/?locale=pl_PL",
    pyszne: "https://www.pyszne.pl/menu/bella-maka",
    // TODO: podmienić na bezpośredni link do opinii w Google (Profil Firmy → "Udostępnij profil").
    google: "https://share.google/XXuL1EpUzALDquNgu",
  },
} as const;
