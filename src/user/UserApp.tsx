import React, { useEffect } from "react";
import "../index.css";
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { Layout } from "../components/Layout";
import { Home } from "../components/Home";
import { About } from "../components/About";
import { Products } from "../components/Products";
import { ProductDetailPage } from "../components/ProductDetailPage";
import { Contact } from "../components/Contact";
import { Cart } from "../components/Cart";
import { CartProvider } from "../context/CartContext";
import { motion, AnimatePresence } from "motion/react";


/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* User Layout */
function UserLayout() {
  const location = useLocation();

  return (
    <Layout>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

const UserApp: React.FC = () => {
  return (
    <CartProvider>
      <Routes>
        <Route element={<UserLayout />}>
          {/* Default User Page */}
          <Route index element={<Navigate to="home" replace />} />

          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="cart" element={<Cart />} />
        </Route>
      </Routes>
    </CartProvider>
  );
};

export default UserApp;
