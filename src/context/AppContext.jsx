import { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [customers, setCustomers] = useState(() => JSON.parse(localStorage.getItem('customers')) || []);
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('products')) || []);
  const [offers, setOffers] = useState(() => JSON.parse(localStorage.getItem('offers')) || []);

  useEffect(() => localStorage.setItem('customers', JSON.stringify(customers)), [customers]);
  useEffect(() => localStorage.setItem('products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('offers', JSON.stringify(offers)), [offers]);

  return (
    <AppContext.Provider value={{ customers, setCustomers, products, setProducts, offers, setOffers }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
