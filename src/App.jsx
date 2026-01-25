import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Componets/Home/Home';
import Header from './Componets/Header/Header';
import Footer from './Componets/Footer/Footer';
import Shop from './Componets/Home/Shop';
import ProductDetails from './Componets/Pages/ProductInfo';
import Cart from './Componets/Pages/Cart';
import { CartProvider } from './Componets/context/CartContext';
import { WishlistProvider } from "./Componets/context/WishlistContext";
import WislistPage from './Componets/Pages/WishlistPage';
import CollectionPage from './Componets/Home/CollectionPage';
import ContactUs from './Componets/Home/Contactus';
import LoginPage from './Componets/Home/LoginPage';
import AboutUs from './Componets/Home/Aboutus';
import NotFound from "./Componets/Home/NotFound";
import WhatsAppChat from './Componets/Home/Whatshopp';
function App() {
  return (
    <>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <Header />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<WislistPage />} />
              <Route path="/collections" element={<CollectionPage />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="*" element={<NotFound />} />



            </Routes>
            {/* ✅ WhatsApp Floating Button – ALL PAGES */}
            <WhatsAppChat />
            <Footer />
          </Router>
        </WishlistProvider>
      </CartProvider>

    </>
  );
}

export default App;
