import React, { useState } from 'react';
import { NavLink, Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, Facebook, Instagram, Twitter, MapPin, Phone, Mail, ShoppingCart, LogIn  } from 'lucide-react';
import log1 from '../images/log1.png';
import { useCart } from '../context/CartContext';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  const role = localStorage.getItem("user_role");
  const username = localStorage.getItem("username");
  const loginTime = localStorage.getItem("login_time");
  const Navigate =useNavigate()

  const navItems = [
    { id: 'home', path: '/user/home', label: 'Home' },
    { id: 'about', path: '/user/about', label: 'About Us' },
    { id: 'products', path: '/user/products', label: 'Products' },
    { id: 'contact', path: '/user/contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#2E2E2E] selection:bg-[#C68642] selection:text-white">
      <nav className="fixed w-full z-50 bg-[#FFF8EE]/90 backdrop-blur-sm border-b border-[#6B4F1D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/user/home" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-12 h-12 bg-[#6B4F1F] rounded-full flex items-center justify-center">
                <img src={log1} alt="" />
              </div>
              <span className="text-[#2E2E2E] text-2xl font-bold tracking-tight">SRI RAM TRADERS</span>
            </Link>

            <div className=" md:flex items-center space-x-8">
              {navItems.map(item => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) => `text-sm font-medium transition-colors hover:text-[#C68642] ${isActive ? 'text-[#C68642]' : 'text-[#2E2E2E]'}`}
                >
                  {item.label}
                </NavLink>
              ))}

              <Link to="/user/cart" className="relative p-2 text-[#2E2E2E] hover:text-[#C68642] transition-colors">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C68642] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {role === "USER" ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">{username}</span>
                  <span className="text-xs text-[#C68642]/80">{loginTime}</span>
                  <button
                    onClick={() => {
                      localStorage.clear();
                      window.location.href = "/login";
                    }}
                    className="text-sm font-medium hover:text-[#C68642]"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link to="/login" className="text-sm font-medium hover:text-[#C68642]">
                 <LogIn size={24}/>
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className=" hidden md:hidden flex items-center gap-4">
              <Link to="/user/cart" className="relative p-2 text-[#2E2E2E]">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C68642] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#2E2E2E] p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="md:hidden bg-[#FFF8EE] border-b border-[#6B4F1D]/10 px-4 pt-2 pb-6 space-y-2">
            {navItems.map(item => (
              <Link key={item.id} to={item.path} className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-[#2E2E2E]">
                {item.label}
              </Link>
            ))}
            {role !== "USER" && (
              <Link to="/login" className="w-full bg-[#6B4F1D] text-[#FFF8EE] px-4 py-3 rounded-lg text-base font-semibold">
                Login
              </Link>
            )}
          </motion.div>
        )}
      </nav>

      <main className="pt-20">{children}</main>
    {/* Footer */}
{/* <footer className="bg-[#2E2E2E] text-[#FFF8EE] pt-16 pb-8">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

      <div className="md:col-span-1">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[#C6864F] rounded-full flex items-center justify-center">
            <img src={log1} alt="Sri Ram Traders" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            SRI RAM TRADERS
          </span>
        </div>

        <p className="text-[#FFF8EE]/70 text-sm leading-relaxed">
          <strong className="text-[#FFF8EE]">Sri Ram Traders</strong> brings the
          authentic sweetness of South Indian villages to your home. 100%
          natural, traditional, and chemical-free palm jaggery.
        </p>
      </div>

    
      <div>
        <h3 className="text-[#C68642] font-semibold mb-6">Quick Links</h3>
        <ul className="space-y-4 text-sm text-[#FFF8EE]/70">
          <li><button onClick={() => Navigate('/user/home')} className="hover:text-white">Home</button></li>
          <li><button onClick={() => Navigate('/user/about')} className="hover:text-white">About Us</button></li>
          <li><button onClick={() => Navigate('/user/products')} className="hover:text-white">Our Products</button></li>
          <li><button onClick={() => Navigate('/user/contact')} className="hover:text-white">Contact</button></li>
        </ul>
      </div>

      <div>
        <h3 className="text-[#C68642] font-semibold mb-6">Contact Us</h3>
        <ul className="space-y-4 text-sm text-[#FFF8EE]/70">
          <li className="flex items-start gap-3">
            <MapPin size={16} className="text-[#C68642] mt-1" />
            <span>134, Puthumanai Pallivasal Street, Udangudi - 628203</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={16} className="text-[#C68642]" />
            +91 63806 29393
          </li>
        </ul>
      </div>


      <div>
        <h3 className="text-[#C68642] font-semibold mb-6">Follow Us</h3>
        <div className="flex gap-4">
          {[Facebook, Instagram, Twitter].map((Icon, idx) => (
            <a
              key={idx}
              href="#"
              className="w-10 h-10 rounded-full border border-[#FFF8EE]/20 flex items-center justify-center hover:bg-[#C68642] hover:border-[#C68642] transition"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

    </div>

 
    <div className="pt-8 border-t border-[#FFF8EE]/10 text-center text-xs text-[#FFF8EE]/40">
      © {new Date().getFullYear()} Karupadi Traditional Sweets. All rights reserved.
    </div>

  </div>
</footer> */}
<footer
  style={{
    backgroundColor: "#2E2E2E",
    color: "#FFF8EE",
    padding: "64px 0 32px",
  }}
>
  <div
    style={{
      maxWidth: "1280px",
      margin: "0 auto",
      padding: "0 16px",
    }}
  >
    {/* Grid */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "48px",
        marginBottom: "48px",
      }}
    >
      {/* Logo + About */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              backgroundColor: "#C6864F",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={log1} alt="Sri Ram Traders" style={{ width: "32px" }} />
          </div>
          <span style={{ fontSize: "20px", fontWeight: "700" }}>
            SRI RAM TRADERS
          </span>
        </div>

        <p
          style={{
            fontSize: "14px",
            lineHeight: "1.6",
            color: "rgba(255,248,238,0.7)",
          }}
        >
          <strong style={{ color: "#FFF8EE" }}>Sri Ram Traders</strong> brings the
          authentic sweetness of South Indian villages to your home. 100%
          natural, traditional, and chemical-free palm jaggery.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 style={{ color: "#C68642", marginBottom: "24px" }}>
          Quick Links
        </h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: "14px" }}>
          {/* {["Home", "About Us", "Our Products", "Contact"].map((item) => (
            <li key={item} style={{ marginBottom: "16px" }}>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(255,248,238,0.7)",
                  cursor: "pointer",
                }}
              >
                {item}
              </button>
            </li>
          ))} */}
            {navItems.map(item => (
              
                 <li key={item} style={{ marginBottom: "16px" }}>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(255,248,238,0.7)",
                  cursor: "pointer",
                }}
              >
                <NavLink
                  key={item.id}
                  to={item.path}
                >
                  {item.label}
                </NavLink>
              </button>
            </li>
              ))}

        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 style={{ color: "#C68642", marginBottom: "24px" }}>
          Contact Us
        </h3>
        <p style={{ fontSize: "14px", color: "rgba(255,248,238,0.7)" }}>
          📍 134, Puthumanai Pallivasal Street, Udangudi - 628203
        </p>
        <p style={{ fontSize: "14px", marginTop: "12px" }}>
          📞 +91 63806 29393
        </p>
      </div>

      {/* Social */}
      <div>
        <h3 style={{ color: "#C68642", marginBottom: "24px" }}>
          Follow Us
        </h3>
        <div style={{ display: "flex", gap: "16px" }}>
          {[Facebook, Instagram, Twitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid rgba(255,248,238,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFF8EE",
              }}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom */}
    <div
      style={{
        borderTop: "1px solid rgba(255,248,238,0.1)",
        paddingTop: "24px",
        textAlign: "center",
        fontSize: "12px",
        color: "rgba(255,248,238,0.4)",
      }}
    >
      © {new Date().getFullYear()} Karupadi Traditional Sweets. All rights reserved.
    </div>
  </div>
</footer>


    </div>
  );
};
