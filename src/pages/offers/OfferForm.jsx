import { useAppContext } from '../../context/AppContext';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function OfferForm() {
  const { customers, products, offers, setOffers } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams();

  const emptyOffer = {
    customerId: '',
    items: [],
    taxRate: 20,
    includeTax: true,
    note: ''
  };

  const [offer, setOffer] = useState(emptyOffer);
  const [currentItem, setCurrentItem] = useState({ productId: '', quantity: 1, price: 0 });

  useEffect(() => {
    if (id) {
      const existing = offers.find((o) => o.id === id);
      if (existing) {
        setOffer({
          customerId: existing.customer.id,
          items: existing.items.map((it) => ({
            productId: it.product.id,
            quantity: it.quantity,
            price: it.price
          })),
          taxRate: existing.taxRate,
          includeTax: existing.includeTax,
          note: existing.note
        });
      }
    }
  }, [id]);

  useEffect(() => {
    if (currentItem.productId) {
      const product = products.find((p) => p.id === currentItem.productId);
      setCurrentItem((ci) => ({ ...ci, price: product ? Number(product.price) : 0 }));
    }
  }, [currentItem.productId]);

  const addItem = () => {
    if (currentItem.productId && currentItem.quantity) {
      setOffer({ ...offer, items: [...offer.items, currentItem] });
      setCurrentItem({ productId: '', quantity: 1, price: 0 });
    }
  };

  const removeItem = (index) => {
    setOffer({ ...offer, items: offer.items.filter((_, i) => i !== index) });
  };

  const subtotal = offer.items.reduce((sum, it) => sum + it.quantity * it.price, 0);
  const total = offer.includeTax ? subtotal * (1 + offer.taxRate / 100) : subtotal;

  const handleSubmit = (e) => {
    e.preventDefault();
    const customer = customers.find((c) => c.id === offer.customerId);
    const items = offer.items.map((it) => ({
      product: products.find((p) => p.id === it.productId),
      quantity: it.quantity,
      price: it.price
    }));
    const newOffer = {
      id: id || Date.now().toString(),
      customer,
      items,
      taxRate: offer.taxRate,
      includeTax: offer.includeTax,
      note: offer.note,
      total
    };
    if (id) {
      setOffers(offers.map((o) => (o.id === id ? newOffer : o)));
    } else {
      setOffers([...offers, newOffer]);
    }
    navigate('/offers');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{id ? 'Teklif Düzenle' : 'Yeni Teklif'}</h2>
      <label>Müşteri</label>
      <select value={offer.customerId} onChange={(e) => setOffer({ ...offer, customerId: e.target.value })} required>
        <option value="">Seçiniz</option>
        {customers.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <h3>Ürün/Hizmetler</h3>
      <div>
        <select value={currentItem.productId} onChange={(e) => setCurrentItem({ ...currentItem, productId: e.target.value })}>
          <option value="">Seçiniz</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          value={currentItem.quantity}
          onChange={(e) => setCurrentItem({ ...currentItem, quantity: Number(e.target.value) })}
        />
        <span>Birim Fiyat: {currentItem.price}</span>
        <button type="button" onClick={addItem}>
          Ekle
        </button>
      </div>
      <ul>
        {offer.items.map((it, idx) => {
          const prod = products.find((p) => p.id === it.productId);
          return (
            <li key={idx}>
              {prod ? prod.name : ''} - {it.quantity} x {it.price}
              <button type="button" onClick={() => removeItem(idx)}>
                Sil
              </button>
            </li>
          );
        })}
      </ul>

      <label>KDV Oranı</label>
      <input
        type="number"
        value={offer.taxRate}
        onChange={(e) => setOffer({ ...offer, taxRate: Number(e.target.value) })}
      />
      <label>
        <input
          type="checkbox"
          checked={offer.includeTax}
          onChange={(e) => setOffer({ ...offer, includeTax: e.target.checked })}
        />
        KDV Dahil
      </label>

      <label>Açıklama</label>
      <textarea value={offer.note} onChange={(e) => setOffer({ ...offer, note: e.target.value })} />

      <p>Toplam: {total.toFixed(2)}</p>
      <button type="submit">Kaydet</button>
    </form>
  );
}
