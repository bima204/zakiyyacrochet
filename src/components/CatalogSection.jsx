import { useMemo, useState } from 'react';
import {
  CATEGORIES,
  buildProductOrderUrl,
  formatRupiah
} from '../data/catalog';

export default function CatalogSection({ products, contactConfig, onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery, products]);

  return (
    <section className="section catalog-section" id="katalog">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Koleksi Pilihan</span>
          <h2>Katalog zakyyacrochet</h2>
          <p>
            Pilih kategori atau cari produk favoritmu, lalu klik <strong>Pesan via WA</strong> untuk konsultasi warna &amp; pemesanan.
          </p>
        </div>

        <div className="catalog-controls">
          <div className="filter-tabs" role="tablist" aria-label="Filter kategori produk">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-btn${isActive ? ' active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="search-box">
            <label htmlFor="searchInput" className="sr-only">Cari produk rajutan</label>
            <input
              type="search"
              id="searchInput"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk (misal: bunny, tote bag, buket)..."
              autoComplete="off"
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((item) => (
              <article key={item.id} className="product-card">
                <div
                  className="product-img-wrap"
                  onClick={() => onSelectProduct(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onSelectProduct(item)}
                >
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="product-badge">{item.categoryLabel}</span>
                </div>
                <div className="product-body">
                  <h3
                    className="product-title"
                    onClick={() => onSelectProduct(item)}
                  >
                    {item.name}
                  </h3>
                  <p className="product-price">{formatRupiah(item.price)}</p>
                  <p className="product-desc">{item.shortDesc}</p>
                  <div className="product-actions">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onSelectProduct(item)}
                    >
                      Detail
                    </button>
                    <a
                      href={buildProductOrderUrl(item.name, item.variants[0], item.price, contactConfig)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Pesan via WA
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>
              Maaf, produk yang kamu cari tidak ditemukan. Coba kata kunci lain atau hubungi kami untuk custom order!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
