import { useState } from 'react';
import { buildWhatsAppUrl } from '../data/catalog';
import { YarnMarkIcon } from './SoftIcons';

export default function Navbar({ contactConfig }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const waHref = buildWhatsAppUrl(
    `Halo ${contactConfig.brandName}! Saya tertarik dengan produk rajutannya.`,
    contactConfig
  );

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#beranda" className="brand" aria-label="zakyyacrochet Beranda">
          <span className="brand-icon" aria-hidden="true">
            <YarnMarkIcon size={24} />
          </span>
          <span className="brand-text">
            zakyya<span>crochet</span>
          </span>
        </a>

        <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Navigasi Utama">
          <a href="#beranda" onClick={closeMenu}>Beranda</a>
          <a href="#katalog" onClick={closeMenu}>Katalog</a>
          <a href="#keunggulan" onClick={closeMenu}>Keunggulan</a>
          <a href="#cara-pesan" onClick={closeMenu}>Cara Pesan</a>
          <a href="#kontak" onClick={closeMenu}>Kontak</a>
        </nav>

        <div className="nav-actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Chat WhatsApp</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Buka menu navigasi"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
