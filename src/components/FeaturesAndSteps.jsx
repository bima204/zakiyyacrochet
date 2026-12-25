import { GiftRibbonIcon, PaletteIcon, YarnMarkIcon } from './SoftIcons';

const FEATURES = [
  {
    Icon: YarnMarkIcon,
    title: 'Benang Premium',
    desc: 'Menggunakan benang milk cotton dan katun pilihan yang halus, tidak mudah berbulu, dan nyaman disentuh.'
  },
  {
    Icon: PaletteIcon,
    title: 'Bisa Custom Warna',
    desc: 'Ingin nuansa pink muda, dusty pink, atau kombinasi warna lain? Kamu bebas request palet warna favoritmu.'
  },
  {
    Icon: GiftRibbonIcon,
    title: 'Cocok untuk Kado',
    desc: 'Setiap pesanan dikemas rapi dengan sentuhan estetik, siap diberikan sebagai hadiah ulang tahun atau wisuda.'
  }
];

const STEPS = [
  {
    num: '01',
    title: 'Pilih Produk',
    desc: 'Jelajahi katalog di atas dan pilih item rajutan yang kamu suka atau lihat detail ukurannya.'
  },
  {
    num: '02',
    title: 'Klik Pesan via WhatsApp',
    desc: 'Format pesanan otomatis terisi. Kamu bisa tambahkan request warna atau kartu ucapan.'
  },
  {
    num: '03',
    title: 'Konfirmasi & Proses',
    desc: 'Admin kami akan mengonfirmasi stok ready atau estimasi pengerjaan pre-order (3–7 hari).'
  },
  {
    num: '04',
    title: 'Kirim ke Alamatmu',
    desc: 'Pesanan dikemas cantik dan dikirim ke seluruh Indonesia dengan aman.'
  }
];

export default function FeaturesAndSteps() {
  return (
    <>
      <section className="section features-section" id="keunggulan">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Kenapa Kami</span>
            <h2>Sentuhan Hangat di Setiap Jahitan</h2>
          </div>
          <div className="features-grid">
            {FEATURES.map(({ Icon, title, desc }) => (
              <article key={title} className="feature-card">
                <div className="feature-icon" aria-hidden="true">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section steps-section" id="cara-pesan">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Mudah &amp; Cepat</span>
            <h2>Cara Pemesanan</h2>
          </div>
          <div className="steps-grid">
            {STEPS.map((step) => (
              <div key={step.num} className="step-card">
                <span className="step-number">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
