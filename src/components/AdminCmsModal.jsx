import { useEffect, useState } from 'react';
import {
  CATEGORIES,
  formatRupiah,
  generateCatalogCode
} from '../data/catalog';

const PRODUCT_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'all');

const EMPTY_FORM = {
  id: '',
  name: '',
  category: 'amigurumi',
  price: 85000,
  image: '/images/product-amigurumi.svg',
  shortDesc: '',
  size: '',
  material: 'Benang Milk Cotton',
  estimate: 'PO 3–5 Hari',
  variantsText: 'Pink Muda (Original), Cream Pastel, Custom Warna'
};

export default function AdminCmsModal({
  isOpen,
  onClose,
  products,
  contactConfig,
  onUpdateProducts,
  onUpdateContact,
  onResetToCode,
  onNotify
}) {
  const [activeTab, setActiveTab] = useState('products');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [contactForm, setContactForm] = useState(() => ({
    ...contactConfig,
    whatsappList: contactConfig.whatsappList?.length
      ? contactConfig.whatsappList
      : [
          {
            id: 'wa-1',
            label: 'Admin Utama',
            number: contactConfig.whatsappNumber || '6281234567890',
            display: contactConfig.displayPhone || '+62 812-3456-7890'
          }
        ],
    instagramList: contactConfig.instagramList?.length
      ? contactConfig.instagramList
      : [
          {
            id: 'ig-1',
            label: 'Official Instagram',
            handle: contactConfig.instagram || '@zakyyacrochet',
            url:
              contactConfig.instagramUrl ||
              `https://instagram.com/${(contactConfig.instagram || 'zakyyacrochet').replace(/^@/, '')}`
          }
        ]
  }));

  useEffect(() => {
    setContactForm({
      ...contactConfig,
      whatsappList: contactConfig.whatsappList?.length
        ? contactConfig.whatsappList
        : [
            {
              id: 'wa-1',
              label: 'Admin Utama',
              number: contactConfig.whatsappNumber || '6281234567890',
              display: contactConfig.displayPhone || '+62 812-3456-7890'
            }
          ],
      instagramList: contactConfig.instagramList?.length
        ? contactConfig.instagramList
        : [
            {
              id: 'ig-1',
              label: 'Official Instagram',
              handle: contactConfig.instagram || '@zakyyacrochet',
              url:
                contactConfig.instagramUrl ||
                `https://instagram.com/${(contactConfig.instagram || 'zakyyacrochet').replace(/^@/, '')}`
            }
          ]
    });
  }, [contactConfig]);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const startAddProduct = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      id: `produk-${Date.now()}`
    });
    setIsFormOpen(true);
  };

  const startEditProduct = (product) => {
    setEditingId(product.id);
    setForm({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      shortDesc: product.shortDesc,
      size: product.size,
      material: product.material,
      estimate: product.estimate,
      variantsText: product.variants.join(', ')
    });
    setIsFormOpen(true);
  };

  const handleDeleteProduct = (id) => {
    const next = products.filter((p) => p.id !== id);
    onUpdateProducts(next);
    onNotify('Produk dihapus dari daftar. Klik "Simpan ke Code" untuk menyimpan permanen.');
  };

  const handleSubmitProduct = (e) => {
    e.preventDefault();
    const catObj = PRODUCT_CATEGORIES.find((c) => c.id === form.category) || PRODUCT_CATEGORIES[0];
    const variants = form.variantsText
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);

    const nextProduct = {
      id: form.id || `produk-${Date.now()}`,
      name: form.name.trim(),
      category: catObj.id,
      categoryLabel: catObj.label,
      price: Number(form.price) || 0,
      image: form.image.trim() || '/images/product-amigurumi.svg',
      shortDesc: form.shortDesc.trim(),
      size: form.size.trim() || '-',
      material: form.material.trim() || '-',
      estimate: form.estimate.trim() || 'PO 3–5 Hari',
      variants: variants.length > 0 ? variants : ['Pink Muda', 'Custom Warna']
    };

    const nextList = editingId
      ? products.map((p) => (p.id === editingId ? nextProduct : p))
      : [...products, nextProduct];

    onUpdateProducts(nextList);
    setIsFormOpen(false);
    setEditingId(null);
    onNotify(editingId ? 'Produk diperbarui!' : 'Produk baru ditambahkan!');
  };

  const handleAddWhatsapp = () => {
    setContactForm((prev) => ({
      ...prev,
      whatsappList: [
        ...prev.whatsappList,
        {
          id: `wa-${Date.now()}`,
          label: `Admin ${prev.whatsappList.length + 1}`,
          number: '',
          display: ''
        }
      ]
    }));
  };

  const handleUpdateWhatsappItem = (id, field, value) => {
    setContactForm((prev) => ({
      ...prev,
      whatsappList: prev.whatsappList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleRemoveWhatsapp = (id) => {
    setContactForm((prev) => ({
      ...prev,
      whatsappList: prev.whatsappList.filter((item) => item.id !== id)
    }));
  };

  const handleAddInstagram = () => {
    setContactForm((prev) => ({
      ...prev,
      instagramList: [
        ...prev.instagramList,
        {
          id: `ig-${Date.now()}`,
          label: `Instagram ${prev.instagramList.length + 1}`,
          handle: '@',
          url: ''
        }
      ]
    }));
  };

  const handleUpdateInstagramItem = (id, field, value) => {
    setContactForm((prev) => ({
      ...prev,
      instagramList: prev.instagramList.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        if (field === 'handle' && (!item.url || item.url.startsWith('https://instagram.com/'))) {
          const clean = value.trim().replace(/^@/, '');
          updated.url = clean ? `https://instagram.com/${clean}` : '';
        }
        return updated;
      })
    }));
  };

  const handleRemoveInstagram = (id) => {
    setContactForm((prev) => ({
      ...prev,
      instagramList: prev.instagramList.filter((item) => item.id !== id)
    }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const normalizedWaList = contactForm.whatsappList
      .map((item) => {
        const cleanNum = item.number.replace(/\D/g, '');
        return {
          ...item,
          number: cleanNum,
          display: item.display.trim() || (cleanNum ? `+${cleanNum}` : '')
        };
      })
      .filter((item) => item.number);

    const normalizedIgList = contactForm.instagramList
      .map((item) => {
        const cleanHandle = item.handle.trim();
        const username = cleanHandle.replace(/^@/, '');
        return {
          ...item,
          handle: cleanHandle.startsWith('@') ? cleanHandle : `@${cleanHandle}`,
          url: item.url.trim() || (username ? `https://instagram.com/${username}` : '')
        };
      })
      .filter((item) => item.handle && item.handle !== '@');

    const primaryWa = normalizedWaList[0] || {
      number: '6281234567890',
      display: '+62 812-3456-7890'
    };
    const primaryIg = normalizedIgList[0] || {
      handle: '@zakyyacrochet',
      url: 'https://instagram.com/zakyyacrochet'
    };

    const updated = {
      ...contactForm,
      whatsappNumber: primaryWa.number,
      displayPhone: primaryWa.display,
      telHref: `tel:+${primaryWa.number}`,
      instagram: primaryIg.handle,
      instagramUrl: primaryIg.url,
      whatsappList: normalizedWaList.length ? normalizedWaList : [primaryWa],
      instagramList: normalizedIgList.length ? normalizedIgList : [primaryIg]
    };
    onUpdateContact(updated);
    onNotify('Info kontak WA & IG diperbarui! Klik "Simpan ke Code" untuk menyimpan permanen.');
  };

  const handleSaveToCode = async () => {
    setIsSaving(true);
    const code = generateCatalogCode(contactConfig, products);
    try {
      const res = await fetch('/__cms/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      if (!res.ok) throw new Error('Save endpoint unavailable');
      onNotify('Berhasil disimpan langsung ke src/data/catalog.js!');
    } catch {
      onNotify('Mode static aktif: gunakan "Salin Kode" atau "Download catalog.js" untuk update file.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyCode = async () => {
    const code = generateCatalogCode(contactConfig, products);
    try {
      await navigator.clipboard.writeText(code);
      onNotify('Kode src/data/catalog.js berhasil disalin!');
    } catch {
      onNotify('Gagal menyalin otomatis. Gunakan tombol Download catalog.js.');
    }
  };

  const handleDownloadCode = () => {
    const code = generateCatalogCode(contactConfig, products);
    const blob = new Blob([code], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'catalog.js';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('File catalog.js diunduh! Replace ke src/data/catalog.js.');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cmsTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content cms-modal">
        <button
          type="button"
          className="modal-close"
          aria-label="Tutup CMS"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="cms-header">
          <span className="section-tag">Code-Based CMS (Tanpa Database)</span>
          <h3 id="cmsTitle">Kelola Katalog zakyyacrochet</h3>
          <p>
            Ubah produk atau nomor kontak secara visual, lalu simpan langsung ke file kode{' '}
            <code>src/data/catalog.js</code>.
          </p>
        </div>

        <div className="cms-tabs">
          <button
            type="button"
            className={`filter-btn${activeTab === 'products' ? ' active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Produk ({products.length})
          </button>
          <button
            type="button"
            className={`filter-btn${activeTab === 'contact' ? ' active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            Kontak &amp; Toko
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="cms-section">
            {!isFormOpen ? (
              <>
                <div className="cms-toolbar">
                  <button type="button" className="btn btn-primary btn-sm" onClick={startAddProduct}>
                    + Tambah Produk Baru
                  </button>
                </div>
                <div className="cms-product-list">
                  {products.map((item) => (
                    <div key={item.id} className="cms-product-row">
                      <img src={item.image} alt={item.name} className="cms-thumb" />
                      <div className="cms-product-info">
                        <strong>{item.name}</strong>
                        <span>
                          {item.categoryLabel} &bull; {formatRupiah(item.price)}
                        </span>
                      </div>
                      <div className="cms-row-actions">
                        <button
                          type="button"
                          className="copy-btn"
                          onClick={() => startEditProduct(item)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="copy-btn cms-delete-btn"
                          onClick={() => handleDeleteProduct(item.id)}
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <form className="cms-form" onSubmit={handleSubmitProduct}>
                <h4>{editingId ? 'Edit Produk' : 'Tambah Produk Baru'}</h4>
                <div className="cms-form-grid">
                  <div className="cms-field">
                    <label htmlFor="cmsName">Nama Produk</label>
                    <input
                      id="cmsName"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Contoh: Sakura Cardigan"
                    />
                  </div>
                  <div className="cms-field">
                    <label htmlFor="cmsCategory">Kategori</label>
                    <select
                      id="cmsCategory"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="cms-field">
                    <label htmlFor="cmsPrice">Harga (Rp)</label>
                    <input
                      id="cmsPrice"
                      type="number"
                      min="0"
                      required
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                    />
                  </div>
                  <div className="cms-field">
                    <label htmlFor="cmsImage">Path / URL Gambar</label>
                    <input
                      id="cmsImage"
                      required
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="/images/product-amigurumi.svg"
                    />
                  </div>
                  <div className="cms-field">
                    <label htmlFor="cmsSize">Ukuran</label>
                    <input
                      id="cmsSize"
                      value={form.size}
                      onChange={(e) => setForm({ ...form, size: e.target.value })}
                      placeholder="Contoh: ± 20 cm"
                    />
                  </div>
                  <div className="cms-field">
                    <label htmlFor="cmsMaterial">Bahan</label>
                    <input
                      id="cmsMaterial"
                      value={form.material}
                      onChange={(e) => setForm({ ...form, material: e.target.value })}
                    />
                  </div>
                  <div className="cms-field">
                    <label htmlFor="cmsEstimate">Estimasi</label>
                    <input
                      id="cmsEstimate"
                      value={form.estimate}
                      onChange={(e) => setForm({ ...form, estimate: e.target.value })}
                    />
                  </div>
                  <div className="cms-field">
                    <label htmlFor="cmsVariants">Varian Warna (pisahkan dengan koma)</label>
                    <input
                      id="cmsVariants"
                      value={form.variantsText}
                      onChange={(e) => setForm({ ...form, variantsText: e.target.value })}
                    />
                  </div>
                </div>
                <div className="cms-field">
                  <label htmlFor="cmsDesc">Deskripsi Singkat</label>
                  <textarea
                    id="cmsDesc"
                    rows="3"
                    required
                    value={form.shortDesc}
                    onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                  />
                </div>
                <div className="cms-form-actions">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setIsFormOpen(false)}
                  >
                    Batal
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    {editingId ? 'Simpan Perubahan' : 'Tambahkan Produk'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {activeTab === 'contact' && (
          <form className="cms-form" onSubmit={handleContactSubmit}>
            <div className="cms-form-grid">
              <div className="cms-field">
                <label htmlFor="cmsBrand">Nama Brand</label>
                <input
                  id="cmsBrand"
                  required
                  value={contactForm.brandName}
                  onChange={(e) => setContactForm({ ...contactForm, brandName: e.target.value })}
                />
              </div>
              <div className="cms-field">
                <label htmlFor="cmsHours">Jam Operasional</label>
                <input
                  id="cmsHours"
                  value={contactForm.hours}
                  onChange={(e) => setContactForm({ ...contactForm, hours: e.target.value })}
                />
              </div>
            </div>

            <div className="cms-subblock">
              <div className="cms-subblock-head">
                <h4>Daftar Nomor WhatsApp</h4>
                <button type="button" className="copy-btn" onClick={handleAddWhatsapp}>
                  + Tambah Nomor WA
                </button>
              </div>
              {contactForm.whatsappList.map((item) => (
                <div key={item.id} className="cms-repeat-row">
                  <input
                    value={item.label}
                    onChange={(e) => handleUpdateWhatsappItem(item.id, 'label', e.target.value)}
                    placeholder="Label (misal: Admin 1)"
                  />
                  <input
                    value={item.number}
                    onChange={(e) => handleUpdateWhatsappItem(item.id, 'number', e.target.value)}
                    placeholder="No WA (6281234567890)"
                    required
                  />
                  <input
                    value={item.display}
                    onChange={(e) => handleUpdateWhatsappItem(item.id, 'display', e.target.value)}
                    placeholder="Tampilan (+62 812-3456-7890)"
                  />
                  {contactForm.whatsappList.length > 1 && (
                    <button
                      type="button"
                      className="copy-btn cms-delete-btn"
                      onClick={() => handleRemoveWhatsapp(item.id)}
                    >
                      Hapus
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="cms-subblock">
              <div className="cms-subblock-head">
                <h4>Daftar Akun Instagram</h4>
                <button type="button" className="copy-btn" onClick={handleAddInstagram}>
                  + Tambah Instagram
                </button>
              </div>
              {contactForm.instagramList.map((item) => (
                <div key={item.id} className="cms-repeat-row">
                  <input
                    value={item.label}
                    onChange={(e) => handleUpdateInstagramItem(item.id, 'label', e.target.value)}
                    placeholder="Label (misal: Official)"
                  />
                  <input
                    value={item.handle}
                    onChange={(e) => handleUpdateInstagramItem(item.id, 'handle', e.target.value)}
                    placeholder="Username (@zakyyacrochet)"
                    required
                  />
                  <input
                    value={item.url}
                    onChange={(e) => handleUpdateInstagramItem(item.id, 'url', e.target.value)}
                    placeholder="https://instagram.com/zakyyacrochet"
                  />
                  {contactForm.instagramList.length > 1 && (
                    <button
                      type="button"
                      className="copy-btn cms-delete-btn"
                      onClick={() => handleRemoveInstagram(item.id)}
                    >
                      Hapus
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="cms-form-actions">
              <button type="submit" className="btn btn-primary btn-sm">
                Terapkan Info Kontak
              </button>
            </div>
          </form>
        )}

        <div className="cms-footer-bar">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleSaveToCode}
            disabled={isSaving}
          >
            {isSaving ? 'Menyimpan...' : 'Simpan ke Code (catalog.js)'}
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleCopyCode}>
            Salin Kode
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleDownloadCode}>
            Download catalog.js
          </button>
          <button type="button" className="copy-btn" onClick={onResetToCode}>
            Reset Draft
          </button>
        </div>
      </div>
    </div>
  );
}
