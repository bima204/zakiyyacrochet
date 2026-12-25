import { BlossomIcon } from './SoftIcons';

export default function Hero({ contactConfig }) {
  return (
    <section className="hero" id="beranda">
      <div className="hero-blob hero-blob-1" aria-hidden="true" />
      <div className="hero-blob hero-blob-2" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="badge-pill">
            <span className="dot" />
            <span>100% Handmade with Love</span>
          </div>
          <h1>Rajutan Manis &amp; Estetik untuk Setiap Momen</h1>
          <p className="hero-subtitle">
            Temukan koleksi amigurumi lucu, tas rajut, buket bunga abadi, hingga aksesori rajut bernuansa pastel dari <strong>{contactConfig.brandName}</strong>. Bisa custom warna sesuai keinginanmu!
          </p>
          <div className="hero-cta">
            <a href="#katalog" className="btn btn-primary">Lihat Katalog</a>
            <a href="#kontak" className="btn btn-outline">Hubungi Kami</a>
          </div>
          <div className="hero-contact-strip">
            <div className="contact-chip">
              <span className="chip-label">WhatsApp / Telepon:</span>
              <a href={contactConfig.telHref} className="chip-value">
                {contactConfig.displayPhone}
              </a>
            </div>
            <div className="contact-chip">
              <span className="chip-label">Instagram:</span>
              <a
                href={
                  contactConfig.instagramUrl ||
                  `https://instagram.com/${(contactConfig.instagram || 'zakyyacrochet').replace(/^@/, '')}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="chip-value"
              >
                {contactConfig.instagram}
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img
              src="/images/hero-crochet.jpg"
              alt="Koleksi rajutan handmade bernuansa pink muda dari zakyyacrochet"
            />
          </div>
          <div className="floating-card">
            <span className="floating-icon-wrap" aria-hidden="true">
              <BlossomIcon size={24} />
            </span>
            <div>
              <strong>Benang Milk Cotton</strong>
              <p>Lembut, rapi &amp; tahan lama</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
