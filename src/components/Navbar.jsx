import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li><Link to="/customers">Müşteriler</Link></li>
        <li><Link to="/products">Ürün/Hizmetler</Link></li>
        <li><Link to="/offers">Teklifler</Link></li>
      </ul>
    </nav>
  );
}
