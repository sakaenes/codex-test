import { useAppContext } from '../../context/AppContext';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const emptyProduct = { name: '', price: '' };

export default function ProductForm() {
  const { products, setProducts } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState(emptyProduct);

  useEffect(() => {
    if (id) {
      const existing = products.find((p) => p.id === id);
      if (existing) setForm(existing);
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      setProducts(products.map((p) => (p.id === id ? form : p)));
    } else {
      setProducts([...products, { ...form, id: Date.now().toString() }]);
    }
    navigate('/products');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{id ? 'Ürün/Hizmet Düzenle' : 'Yeni Ürün/Hizmet'}</h2>
      <input name="name" placeholder="İsim" value={form.name} onChange={handleChange} required />
      <input name="price" type="number" placeholder="Fiyat" value={form.price} onChange={handleChange} required />
      <button type="submit">Kaydet</button>
    </form>
  );
}
