import { useEffect, useState } from 'react';
import { buildProductOrderUrl, formatRupiah } from '../data/catalog';

export default function ProductModal({ product, contactConfig, onClose }) {
  const [selectedVariant, setSelectedVariant] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || '');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant = selectedVariant || product.variants[0];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button
          type="button"
          className="modal-close"
          aria-label="Tutup detail produk"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="modal-grid">
          <div className="modal-img-wrap">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="modal-body">
            <span className="product-badge">{product.categoryLabel}</span>
            <h3 id="modalTitle">{product.name}</h3>
            <p className="modal-price">{formatRupiah(product.price)}</p>
            <p className="modal-desc">{product.shortDesc}</p>

            <div className="modal-meta">
              <div><strong>Ukuran:</strong> {product.size}</div>
              <div><strong>Bahan:</strong> {product.material}</div>
              <div><strong>Estimasi:</strong> {product.estimate}</div>
            </div>

            <div className="variant-group">
              <label htmlFor="variantSelect">Pilih Nuansa Warna:</label>
              <select
                id="variantSelect"
                value={activeVariant}
                onChange={(e) => setSelectedVariant(e.target.value)}
              >
                {product.variants.map((variant) => (
                  <option key={variant} value={variant}>
                    {variant}
                  </option>
                ))}
              </select>
            </div>

            <a
              href={buildProductOrderUrl(product.name, activeVariant, product.price, contactConfig)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-full"
            >
              Pesan Produk Ini via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
