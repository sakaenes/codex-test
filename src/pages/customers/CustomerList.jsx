import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

export default function CustomerList() {
  const { customers, setCustomers } = useAppContext();

  const handleDelete = (id) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h2>Müşteriler</h2>
      <Link to="/customers/new">Yeni Müşteri</Link>
      <ul>
        {customers.map((c) => (
          <li key={c.id}>
            {c.name} - {c.email}
            <Link to={`/customers/edit/${c.id}`}>Düzenle</Link>
            <button onClick={() => handleDelete(c.id)}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
