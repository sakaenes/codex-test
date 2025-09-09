import Navbar from './components/Navbar';
import CustomerList from './pages/customers/CustomerList';
import CustomerForm from './pages/customers/CustomerForm';
import ProductList from './pages/products/ProductList';
import ProductForm from './pages/products/ProductForm';
import OfferList from './pages/offers/OfferList';
import OfferForm from './pages/offers/OfferForm';
import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/customers" />} />
        <Route path="/customers" element={<CustomerList />} />
        <Route path="/customers/new" element={<CustomerForm />} />
        <Route path="/customers/edit/:id" element={<CustomerForm />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/new" element={<ProductForm />} />
        <Route path="/products/edit/:id" element={<ProductForm />} />
        <Route path="/offers" element={<OfferList />} />
        <Route path="/offers/new" element={<OfferForm />} />
        <Route path="/offers/edit/:id" element={<OfferForm />} />
      </Routes>
    </>
  );
}

export default App;
