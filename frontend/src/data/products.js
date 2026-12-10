export const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbw_850GIXmJ1L8TJLqqMC3FgMVaGuxUQ38smUZTZ5jylzJZOgccgtCPLkDurgtPtVSJDQ/exec";

export const isApiConfigured = () =>
  typeof WEB_APP_URL === "string" &&
  WEB_APP_URL.trim().startsWith("https://script.google.com/");

export const BUSINESS_INFO = {
  brand: "Lasera Attire",
  brandUpper: "LASERA.ATTIRE",
  tagline:
    "LASERA.ATTIRE hadir sebagai pilihan busana kebaya yang mengutamakan keindahan desain, detail, dan kenyamanan. Menghadirkan kebaya dengan sentuhan elegan dan timeless untuk menemani berbagai momen spesial.",
  igHandle: "@lasera.attire",
  igUrl: "https://instagram.com/lasera.attire",
  tiktokHandle: "@lasera.attire",
  tiktokUrl: "https://tiktok.com/@lasera.attire",
  waNumber: "628818688192",
  waDisplay: "+62 881-8688-192",
  bank: {
    name: "BCA",
    number: "8021242519",
    holder: "Anisa Nurmalasari",
  },
  addressNote:
    "Fitting dilakukan tanpa appointment sesuai jam operasional (terakhir kedatangan pukul 19.30 WIB). Hubungi admin via WhatsApp untuk share lokasi.",
};

const formatRupiah = (angka) => "Rp " + angka.toLocaleString("id-ID");

const buildPackages = (hargaSet) => {
  if (!hargaSet) {
    return [
      { label: "1 Set Lengkap (3 Hari)", price: "Hubungi Admin" },
      { label: "Tanpa Rok (Potong Rp 30.000 dari 1 Set)", price: "Hubungi Admin" },
    ];
  }
  return [
    { label: "1 Set Lengkap (3 Hari)", price: formatRupiah(hargaSet) },
    { label: "Tanpa Rok (Potong Rp 30.000)", price: formatRupiah(hargaSet - 30000) },
  ];
};

const INCLUDE_5_ITEM = "Include 5 Item: Kebaya, Rok, Kamisol, Hijab, Selendang (jika ada)";
const INCLUDE_4_ITEM = "Include 4 Item: Kebaya, Rok, Kamisol, Selendang (jika ada)";
const DEFAULT_DESC = "Sewa 3 hari (H-1, Hari H, H+1). Free laundry dan free resize.";

export const kebayaData = {
  "K-001": {
    name: "Amanda Maroon Two Tone",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-001.webp"],
  },
  "K-002": {
    name: "Jantung Hati Pink Rose Gold",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-002.webp"],
  },
  "K-003": {
    name: "Aluna Ivory Pink",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 380000,
    priceStart: "Rp 380.000",
    packages: buildPackages(380000),
    images: ["/kebaya/K-003.webp"],
  },
  "K-004": {
    name: "Jantung Hati Pink Fuchsia",
    ld: "LD 100–110 cm (Free Resize)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-004.webp"],
  },
  "K-005": {
    name: "Lasera Series K-005",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_4_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 420000,
    priceStart: "Rp 420.000",
    packages: buildPackages(420000),
    images: ["/kebaya/K-005.webp"],
  },
  "K-006": {
    name: "Amira Mahogany",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 350000,
    priceStart: "Rp 350.000",
    packages: buildPackages(350000),
    images: ["/kebaya/K-006.webp"],
  },
  "K-007": {
    name: "Alora Dusty Pink",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_4_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 350000,
    priceStart: "Rp 350.000",
    packages: buildPackages(350000),
    images: ["/kebaya/K-007.webp"],
  },
  "K-008": {
    name: "Bellaruna Dusty Pink",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-008.webp"],
  },
  "K-009": {
    name: "Magnetis Emerald Bunga",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 380000,
    priceStart: "Rp 380.000",
    packages: buildPackages(380000),
    images: ["/kebaya/K-009.webp"],
  },
  "K-010": {
    name: "Alodia Soft Blue",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 350000,
    priceStart: "Rp 350.000",
    packages: buildPackages(350000),
    images: ["/kebaya/K-010.webp"],
  },
  "K-011": {
    name: "Matcha Strawberry",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-011.webp"],
  },
  "K-012": {
    name: "Lasera Burgundy",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 380000,
    priceStart: "Rp 380.000",
    packages: buildPackages(380000),
    images: ["/kebaya/K-012.webp"],
  },
  "K-013": {
    name: "Jantung Hati",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-013.webp"],
  },
  "K-014": {
    name: "Calista Coksu",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 380000,
    priceStart: "Rp 380.000",
    packages: buildPackages(380000),
    images: ["/kebaya/K-014.webp"],
  },
  "K-015": {
    name: "Florence Navy on Burgundy",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 450000,
    priceStart: "Rp 450.000",
    packages: buildPackages(450000),
    images: ["/kebaya/K-015.webp"],
  },
  "K-016": {
    name: "Kalista Yellow Purple",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: null,
    priceStart: "Hubungi Admin",
    packages: buildPackages(null),
    images: ["/kebaya/K-016.webp"],
  },
  "K-017": {
    name: "Maheswari Navy",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: null,
    priceStart: "Hubungi Admin",
    packages: buildPackages(null),
    images: ["/kebaya/K-017.webp"],
  },
  "K-018": {
    name: "Morena Pink",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-018.webp"],
  },
  "K-019": {
    name: "Narena Pink Blue",
    ld: "Free Resize (Tanya Admin untuk Detail LD)",
    include: INCLUDE_5_ITEM,
    description: DEFAULT_DESC,
    priceNumber: 400000,
    priceStart: "Rp 400.000",
    packages: buildPackages(400000),
    images: ["/kebaya/K-019.webp"],
  },
};

// === KATALOG MENDATANG (Isi saat foto sudah tersedia di folder public) ===
export const dressData = {};
export const kemejaData = {};
export const heelsData = {};

export const CATEGORY_LIST = [
  { id: "kebaya", label: "Kebaya", data: kebayaData },
  { id: "dress", label: "Dress", data: dressData },
  { id: "kemeja", label: "Kemeja", data: kemejaData },
  { id: "heels", label: "Heels", data: heelsData },
];

export const getBookingApiKey = (code, size) =>
  size && size !== "-" ? `${code}-${size}` : String(code);

export const findProductByCode = (code) => {
  for (const cat of CATEGORY_LIST) {
    if (cat.data && cat.data[code]) {
      return {
        code,
        category: cat.id,
        categoryLabel: cat.label,
        ...cat.data[code],
      };
    }
  }
  return null;
};