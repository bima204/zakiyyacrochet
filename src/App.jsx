import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTACT_CONFIG, PRODUCTS } from './data/catalog';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import FeaturesAndSteps from './components/FeaturesAndSteps';
import ContactSection from './components/ContactSection';
import ProductModal from './components/ProductModal';
import AdminCmsModal from './components/AdminCmsModal';
import { FloatingWhatsApp, Footer } from './components/Footer';

const STORAGE_KEY = 'zakyyacrochet_cms_draft_v1';

export default function App() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.products)) return parsed.products;
      }
    } catch {
      // ignore storage errors
    }
    return PRODUCTS;
  });

  const [contactConfig, setContactConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.contactConfig) return parsed.contactConfig;
      }
    } catch {
      // ignore storage errors
    }
    return CONTACT_CONFIG;
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCmsOpen, setIsCmsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ products, contactConfig })
      );
    } catch {
      // ignore storage errors
    }
  }, [products, contactConfig]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  const handleResetToCode = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProducts(PRODUCTS);
    setContactConfig(CONTACT_CONFIG);
    showToast('Data dikembalikan sesuai file src/data/catalog.js.');
  };

  return (
    <>
      <Navbar contactConfig={contactConfig} />
      <main>
        <Hero contactConfig={contactConfig} />
        <CatalogSection
          products={products}
          contactConfig={contactConfig}
          onSelectProduct={setSelectedProduct}
        />
        <FeaturesAndSteps />
        <ContactSection
          contactConfig={contactConfig}
          onCopySuccess={showToast}
        />
      </main>
      <Footer
        contactConfig={contactConfig}
        onOpenCms={() => setIsCmsOpen(true)}
      />
      <FloatingWhatsApp contactConfig={contactConfig} />

      <ProductModal
        product={selectedProduct}
        contactConfig={contactConfig}
        onClose={() => setSelectedProduct(null)}
      />

      <AdminCmsModal
        isOpen={isCmsOpen}
        onClose={() => setIsCmsOpen(false)}
        products={products}
        contactConfig={contactConfig}
        onUpdateProducts={setProducts}
        onUpdateContact={setContactConfig}
        onResetToCode={handleResetToCode}
        onNotify={showToast}
      />

      <div className={`toast${toastVisible ? ' show' : ''}`} role="status" aria-live="polite">
        {toastMessage}
      </div>
    </>
  );
}
