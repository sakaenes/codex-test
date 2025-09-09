import { useAppContext } from '../../context/AppContext';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const emptyCustomer = {
  name: '',
  address: '',
  email: '',
  taxNumber: '',
  phone: '',
  contactPerson: ''
};

export default function CustomerForm() {
  const { customers, setCustomers } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState(emptyCustomer);

  useEffect(() => {
    if (id) {
      const existing = customers.find((c) => c.id === id);
      if (existing) setForm(existing);
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      setCustomers(customers.map((c) => (c.id === id ? form : c)));
    } else {
      setCustomers([...customers, { ...form, id: Date.now().toString() }]);
    }
    navigate('/customers');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{id ? 'Müşteri Düzenle' : 'Yeni Müşteri'}</h2>
      <input name="name" placeholder="İsim" value={form.name} onChange={handleChange} required />
      <input name="address" placeholder="Adres" value={form.address} onChange={handleChange} />
      <input name="email" placeholder="E-posta" value={form.email} onChange={handleChange} />
      <input name="taxNumber" placeholder="Vergi No" value={form.taxNumber} onChange={handleChange} />
      <input name="phone" placeholder="Telefon" value={form.phone} onChange={handleChange} />
      <input name="contactPerson" placeholder="İrtibat Kişisi" value={form.contactPerson} onChange={handleChange} />
      <button type="submit">Kaydet</button>
    </form>
  );
}
