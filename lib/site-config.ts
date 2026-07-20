export const siteConfig = {
  brand: "Henna Heaven By IFRA",
  shortBrand: "Henna Heaven 47",
  businessType: "Professional Henna Artist and Henna Service Provider",
  experienceYears: 6,
  regions: ["Pakistan", "UAE"],
  whatsappMessage:
    "Hello Henna Heaven 47, I would like to inquire about a henna booking.",
  whatsappContacts: {
    uae: {
      label: "Book in UAE",
      display: "056 981 4933",
      number: "+971569814933",
    },
    pakistan: {
      label: "Book in Pakistan",
      display: "0313 719 7371",
      number: "+923137197371",
    },
  },
  socials: {
    instagram: "https://www.instagram.com/henna_heaven47/",
    tiktok: "https://www.tiktok.com/@hennaheaven47",
    youtube: "https://www.youtube.com/@HennaHeaven47",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Booking", href: "#booking" },
  ],
};

export const createWhatsappUrl = (number = siteConfig.whatsappContacts.uae.number) =>
  `https://wa.me/${number.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    siteConfig.whatsappMessage,
  )}`;
