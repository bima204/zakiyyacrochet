import { buildWhatsAppUrl } from '../data/catalog';
import {
  BlossomIcon,
  ClockSoftIcon,
  InstagramSoftIcon,
  PhoneSoftIcon
} from './SoftIcons';

export default function ContactSection({ contactConfig, onCopySuccess }) {
  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(contactConfig.displayPhone);
      onCopySuccess(`Nomor ${contactConfig.displayPhone} berhasil disalin!`);
    } catch {
      onCopySuccess(`Silakan catat nomor: ${contactConfig.displayPhone}`);
    }
  };

  const waHref = buildWhatsAppUrl(
    `Halo ${contactConfig.brandName}! Saya ingin tanya tentang katalog rajutan.`,
    contactConfig
  );

  return (
    <section className="section contact-section" id="kontak">
      <div className="container">
        <div className="contact-card">
          <div className="contact-info">
            <span className="section-tag">Hubungi Kami</span>
            <h2>Ada Pertanyaan atau Mau Custom Order?</h2>
            <p>
              Jangan ragu untuk menghubungi tim <strong>{contactConfig.brandName}</strong>. Kami siap membantu memilihkan hadiah atau rajutan impianmu!
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <PhoneSoftIcon size={20} />
                </span>
                <div>
                  <span className="contact-label">Nomor WhatsApp / Telepon</span>
                  <div className="phone-row">
                    <a href={contactConfig.telHref} className="contact-value">
                      {contactConfig.displayPhone}
                    </a>
                    <button
                      type="button"
                      className="copy-btn"
                      title="Salin nomor telepon"
                      onClick={handleCopyPhone}
                    >
                      Salin Nomor
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <InstagramSoftIcon size={20} />
                </span>
                <div>
                  <span className="contact-label">Instagram</span>
                  <span className="contact-value">{contactConfig.instagram}</span>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <ClockSoftIcon size={20} />
                </span>
                <div>
                  <span className="contact-label">Jam Operasional Admin</span>
                  <span className="contact-value">{contactConfig.hours}</span>
                </div>
              </div>
            </div>

            <div className="contact-cta">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Chat WhatsApp Sekarang
              </a>
              <a href={contactConfig.telHref} className="btn btn-outline">
                Telepon Langsung
              </a>
            </div>
          </div>

          <div className="contact-banner">
            <div className="banner-inner">
              <span className="banner-icon-wrap" aria-hidden="true">
                <BlossomIcon size={40} />
              </span>
              <h3>Terima Pesanan Souvenir &amp; Hampers</h3>
              <p>
                Untuk acara ulang tahun, bridesmaid, atau wisuda dengan harga spesial pemesanan banyak.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
