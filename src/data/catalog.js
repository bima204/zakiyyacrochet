// Konfigurasi Kontak zakyyacrochet — ubah nomor di sini untuk memperbarui seluruh website
export const CONTACT_CONFIG = {
  whatsappNumber: '6281234567890',
  displayPhone: '+62 812-3456-7890',
  telHref: 'tel:+6281234567890',
  instagram: '@zakyyacrochet',
  instagramUrl: 'https://instagram.com/zakyyacrochet',
  whatsappList: [
    {
      id: 'wa-1',
      label: 'Admin Utama',
      number: '6281234567890',
      display: '+62 812-3456-7890'
    }
  ],
  instagramList: [
    {
      id: 'ig-1',
      label: 'Official Instagram',
      handle: '@zakyyacrochet',
      url: 'https://instagram.com/zakyyacrochet'
    }
  ],
  hours: 'Senin – Sabtu, 09.00 – 20.00 WIB',
  brandName: 'zakyyacrochet'
};

export const CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'amigurumi', label: 'Amigurumi' },
  { id: 'tas', label: 'Tas Rajut' },
  { id: 'buket', label: 'Buket Bunga' },
  { id: 'aksesoris', label: 'Aksesoris' }
];

export const PRODUCTS = [
  {
    id: 'bunny-amigurumi',
    name: 'Pinky Bunny Amigurumi',
    category: 'amigurumi',
    categoryLabel: 'Amigurumi',
    price: 85000,
    image: '/images/product-amigurumi.svg',
    shortDesc: 'Boneka kelinci rajut super lembut dengan pipi merona, cocok untuk kado spesial atau pajangan meja.',
    size: 'Tinggi ± 18 cm',
    material: 'Benang Milk Cotton & Dakron Grade A',
    estimate: 'Ready / PO 3–4 Hari',
    variants: ['Pink Muda (Original)', 'Dusty Pink', 'Cream Pastel', 'Custom Warna']
  },
  {
    id: 'granny-totebag',
    name: 'Blush Granny Tote Bag',
    category: 'tas',
    categoryLabel: 'Tas Rajut',
    price: 165000,
    image: '/images/product-totebag.svg',
    shortDesc: 'Tas rajut motif granny square bernuansa pink muda dan cream, muat buku catatan, dompet, dan perlengkapan harian.',
    size: '32 x 34 cm (Tali 55 cm)',
    material: 'Benang Katun Bali + Furing Katun',
    estimate: 'PO 5–7 Hari',
    variants: ['Pink Muda & Cream', 'Full Pastel Pink', 'Sakura & Lilac', 'Custom Warna']
  },
  {
    id: 'tulip-bouquet',
    name: 'Sakura Tulip Bouquet',
    category: 'buket',
    categoryLabel: 'Buket Bunga',
    price: 135000,
    image: '/images/product-bouquet.jpg',
    shortDesc: 'Buket bunga tulip dan mawar rajut yang tidak akan layu, lengkap dengan wrapping estetik dan pita pink.',
    size: 'Tinggi ± 35 cm (Isi 5 Tangkai)',
    material: 'Benang Milk Cotton & Kertas Cellophane',
    estimate: 'Ready / PO 3–5 Hari',
    variants: ['Pink Muda & Putih', 'Rose & Blush', 'Peach Pastel', 'Custom Jumlah Tangkai']
  },
  {
    id: 'daisy-buckethat',
    name: 'Daisy Pastel Bucket Hat',
    category: 'aksesoris',
    categoryLabel: 'Aksesoris',
    price: 95000,
    image: '/images/product-buckethat.jpg',
    shortDesc: 'Topi rajut bucket hat dengan aksen bunga daisy manis, ringan dipakai dan bikin OOTD makin estetik.',
    size: 'Lingkar Kepala 56–58 cm (All Size)',
    material: 'Benang Soft Cotton',
    estimate: 'PO 4–5 Hari',
    variants: ['Pink Muda & Putih', 'Cream & Pink', 'Baby Pink Polos', 'Custom Ukuran']
  },
  {
    id: 'berry-keychain',
    name: 'Strawberry & Heart Keychain',
    category: 'aksesoris',
    categoryLabel: 'Aksesoris',
    price: 35000,
    image: '/images/product-keychain.svg',
    shortDesc: 'Gantungan kunci & bag charm rajut bentuk stroberi dan hati mini dengan pengait emas yang manis.',
    size: '± 6–7 cm',
    material: 'Benang Milk Cotton + Pengait Alloy',
    estimate: 'Ready Stock',
    variants: ['Paket Strawberry & Heart', 'Strawberry Pink Muda', 'Mini Heart Pink', 'Souvenir (>10 pcs)']
  }
];

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

export function buildWhatsAppUrl(message, contactConfig = CONTACT_CONFIG) {
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderUrl(productName, variant, price, contactConfig = CONTACT_CONFIG) {
  const text = `Halo ${contactConfig.brandName}! Saya ingin memesan:\n• Produk: ${productName}\n• Varian: ${variant}\n• Harga: ${formatRupiah(price)}\n\nApakah masih tersedia / bisa PO?`;
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function generateCatalogCode(contactConfig, products) {
  const contactJson = JSON.stringify(contactConfig, null, 2);
  const categoriesJson = JSON.stringify(CATEGORIES, null, 2);
  const productsJson = JSON.stringify(products, null, 2);

  return `// Konfigurasi Kontak zakyyacrochet — dikelola via Code CMS atau edit langsung
export const CONTACT_CONFIG = ${contactJson};

export const CATEGORIES = ${categoriesJson};

export const PRODUCTS = ${productsJson};

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

export function buildWhatsAppUrl(message, contactConfig = CONTACT_CONFIG) {
  return \`https://wa.me/\${contactConfig.whatsappNumber}?text=\${encodeURIComponent(message)}\`;
}

export function buildProductOrderUrl(productName, variant, price, contactConfig = CONTACT_CONFIG) {
  const text = \`Halo \${contactConfig.brandName}! Saya ingin memesan:\\n• Produk: \${productName}\\n• Varian: \${variant}\\n• Harga: \${formatRupiah(price)}\\n\\nApakah masih tersedia / bisa PO?\`;
  return buildWhatsAppUrl(text, contactConfig);
}
`;
}
