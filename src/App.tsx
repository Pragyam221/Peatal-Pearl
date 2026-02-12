import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import MobileWrapper from './components/layout/MobileWrapper';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/Cart';
import CheckoutPage from './pages/Checkout';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Favorites from './pages/Favorites';

// Placeholder Pages (Temporary)
const Browse = () => <div className="p-6"><h1 className="text-3xl font-serif">Explore</h1></div>;
const Profile = () => <div className="p-6"><h1 className="text-3xl font-serif">Account</h1></div>;

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="pb-20"
    >
      {children}
    </motion.div>
  );
};

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <MobileWrapper>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                <Route path="/browse" element={<PageTransition><Browse /></PageTransition>} />
                <Route path="/cart" element={<PageTransition><CartPage /></PageTransition>} />
                <Route path="/checkout" element={<PageTransition><CheckoutPage /></PageTransition>} />
                <Route path="/favorites" element={<PageTransition><Favorites /></PageTransition>} />
                <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
                <Route path="/product/:id" element={<PageTransition><ProductDetails /></PageTransition>} />
              </Routes>
            </AnimatePresence>
            <BottomNav />
          </MobileWrapper>
        </Router>
      </WishlistProvider>
    </CartProvider>
  )
}

export default App
