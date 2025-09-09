import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

export default function ProductList() {
  const { products, setProducts } = useAppContext();

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>Ürün/Hizmetler</h2>
      <Link to="/products/new">Yeni Ürün/Hizmet</Link>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - {p.price}
            <Link to={`/products/edit/${p.id}`}>Düzenle</Link>
            <button onClick={() => handleDelete(p.id)}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
