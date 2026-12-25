import { buildWhatsAppUrl } from '../data/catalog';

export function Footer({ contactConfig, onOpenCms }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-text">
            zakyya<span>crochet</span>
          </span>
          <p>Handmade crochet bernuansa lembut &amp; estetik.</p>
        </div>
        <div className="footer-contact">
          <span>
            WA: <a href={contactConfig.telHref}>{contactConfig.displayPhone}</a>
          </span>
          <span>
            IG:{' '}
            <a
              href={
                contactConfig.instagramUrl ||
                `https://instagram.com/${(contactConfig.instagram || 'zakyyacrochet').replace(/^@/, '')}`
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {contactConfig.instagram}
            </a>
          </span>
          <button type="button" className="copy-btn cms-open-btn" onClick={onOpenCms}>
            Kelola Katalog (CMS)
          </button>
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {contactConfig.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp({ contactConfig }) {
  const waHref = buildWhatsAppUrl(
    `Halo ${contactConfig.brandName}! Saya lihat katalognya dan ingin bertanya.`,
    contactConfig
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat WhatsApp zakyyacrochet"
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.109-1.344-5.141-4.484-5.297-4.688-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.594.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
      </svg>
      <span>Chat Kami</span>
    </a>
  );
}
