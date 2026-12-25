import { buildWhatsAppUrl } from '../data/catalog';
import {
  BlossomIcon,
  ClockSoftIcon,
  InstagramSoftIcon,
  PhoneSoftIcon
} from './SoftIcons';

export default function ContactSection({ contactConfig, onCopySuccess }) {
  const whatsappList = contactConfig.whatsappList?.length
    ? contactConfig.whatsappList
    : [
        {
          id: 'wa-1',
          label: 'Admin Utama',
          number: contactConfig.whatsappNumber,
          display: contactConfig.displayPhone
        }
      ];

  const instagramList = contactConfig.instagramList?.length
    ? contactConfig.instagramList
    : [
        {
          id: 'ig-1',
          label: 'Official Instagram',
          handle: contactConfig.instagram,
          url:
            contactConfig.instagramUrl ||
            `https://instagram.com/${(contactConfig.instagram || 'zakyyacrochet').replace(/^@/, '')}`
        }
      ];

  const handleCopyPhone = async (displayNumber) => {
    try {
      await navigator.clipboard.writeText(displayNumber);
      onCopySuccess(`Nomor ${displayNumber} berhasil disalin!`);
    } catch {
      onCopySuccess(`Silakan catat nomor: ${displayNumber}`);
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
                  <div className="contact-multi-list">
                    {whatsappList.map((wa) => (
                      <div key={wa.id} className="phone-row">
                        <a href={`tel:+${wa.number}`} className="contact-value">
                          {wa.display}
                        </a>
                        {whatsappList.length > 1 && (
                          <span className="contact-subtag">{wa.label}</span>
                        )}
                        <button
                          type="button"
                          className="copy-btn"
                          title="Salin nomor telepon"
                          onClick={() => handleCopyPhone(wa.display)}
                        >
                          Salin
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <InstagramSoftIcon size={20} />
                </span>
                <div>
                  <span className="contact-label">Instagram</span>
                  <div className="contact-multi-list">
                    {instagramList.map((ig) => (
                      <div key={ig.id} className="phone-row">
                        <a
                          href={ig.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-value contact-link"
                        >
                          {ig.handle}
                        </a>
                        {instagramList.length > 1 && (
                          <span className="contact-subtag">{ig.label}</span>
                        )}
                      </div>
                    ))}
                  </div>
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
