import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import exportOfferPDF from './OfferPDF';

export default function OfferList() {
  const { offers, setOffers } = useAppContext();

  const handleDelete = (id) => {
    setOffers(offers.filter((o) => o.id !== id));
  };

  return (
    <div>
      <h2>Teklifler</h2>
      <Link to="/offers/new">Yeni Teklif</Link>
      <ul>
        {offers.map((o) => (
          <li key={o.id}>
            {o.customer.name} - {o.total.toFixed(2)}
            <button onClick={() => exportOfferPDF(o)}>PDF</button>
            <Link to={`/offers/edit/${o.id}`}>Düzenle</Link>
            <button onClick={() => handleDelete(o.id)}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
