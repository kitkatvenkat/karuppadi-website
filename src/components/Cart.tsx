import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, MessageSquare } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCart } from '../context/CartContext';

export const Cart: React.FC = () => {
  const { cart: items, removeFromCart, updateQuantity } = useCart();
  const [customerData, setCustomerData] = React.useState({
    name: '',
    address: '',
    phone: ''
  });

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const delivery = subtotal > 1000 ? 0 : 50;
  const total = subtotal + delivery;

  const handleOrder = () => {
    if (!customerData.name || !customerData.address || !customerData.phone) {
      alert("Please fill in your delivery details.");
      return;
    }

    const phone = "9965365621";
    const orderDetails = items.map(item => `- ${item.quantity} x ${item.product.name} (₹${item.product.price * item.quantity})`).join('\n');
    
    const message = `*New Order from Karupadi Website*\n\n` +
      `*Order Details:*\n${orderDetails}\n\n` +
      `*Subtotal:* ₹${subtotal}\n` +
      `*Delivery:* ₹${delivery}\n` +
      `*Total:* ₹${total}\n\n` +
      `*Delivery To:*\n` +
      `Name: ${customerData.name}\n` +
      `Phone: ${customerData.phone}\n` +
      `Address: ${customerData.address}`;

    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (items.length === 0) {
    return (
      <div className="py-24 bg-[#FFF8EE] min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-[#6B4F1D]/10 rounded-full flex items-center justify-center text-[#6B4F1D] mb-8">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-3xl font-bold text-[#2E2E2E] mb-4">Your cart is empty</h2>
        <p className="text-[#2E2E2E]/60 mb-12 max-w-md">
          It looks like you haven't added anything to your cart yet. Explore our traditional village Karupadi collection.
        </p>
        <Link 
          to="/user/products"
          className="bg-[#6B4F1D] text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#2E2E2E] transition-all"
        >
          Browse Products <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-20 bg-[#FFF8EE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-[#2E2E2E] mb-12">Your Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <motion.div 
                key={item.product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-[2rem] shadow-lg flex flex-col sm:flex-row items-center gap-6"
              >
                <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-bold text-[#2E2E2E] mb-1">{item.product.name}</h3>
                  <p className="text-[#2E2E2E]/50 text-sm mb-4">{item.product.weight}</p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center bg-[#FFF8EE] rounded-full px-2 py-1">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:text-[#C68642]"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:text-[#C68642]"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500 hover:text-red-600 p-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-lg font-bold text-[#6B4F1D]">₹{item.product.price * item.quantity}</p>
                  <p className="text-xs text-[#2E2E2E]/40">₹{item.product.price} / unit</p>
                </div>
              </motion.div>
            ))}

            <Link 
              to="/user/products"
              className="inline-flex items-center gap-2 mt-8 text-[#6B4F1D] font-bold hover:gap-3 transition-all"
            >
              <ArrowRight size={20} className="rotate-180" /> Continue Shopping
            </Link>
          </div>

          {/* Checkout Section */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-[#6B4F1D]/5">
              <h2 className="text-2xl font-bold text-[#2E2E2E] mb-8">Order Summary</h2>
              
              {/* Delivery Details Form */}
              <div className="space-y-4 mb-8">
                <h3 className="text-sm font-bold text-[#6B4F1D] uppercase tracking-wider">Delivery Details</h3>
                <input 
                  type="text" 
                  placeholder="Full Name"
                  value={customerData.name}
                  onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                  className="w-full bg-[#FFF8EE] border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#C68642]"
                />
                <input 
                  type="text" 
                  placeholder="Phone Number"
                  value={customerData.phone}
                  onChange={(e) => setCustomerData({...customerData, phone: e.target.value})}
                  className="w-full bg-[#FFF8EE] border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#C68642]"
                />
                <textarea 
                  placeholder="Full Address"
                  rows={3}
                  value={customerData.address}
                  onChange={(e) => setCustomerData({...customerData, address: e.target.value})}
                  className="w-full bg-[#FFF8EE] border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#C68642] resize-none"
                />
              </div>

              <div className="space-y-4 pt-4 border-t border-[#6B4F1D]/10">
                <div className="flex justify-between text-[#2E2E2E]/60">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#2E2E2E]/60">
                  <span>Delivery Fee</span>
                  <span>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-[#2E2E2E] pt-4 border-t border-[#6B4F1D]/10">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleOrder}
                className="w-full bg-[#25D366] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 mt-8 shadow-xl shadow-[#25D366]/20 transition-all"
              >
                <MessageSquare size={20} /> Order via WhatsApp
              </motion.button>
              
              <p className="text-center text-[10px] text-[#2E2E2E]/40 mt-6 leading-relaxed uppercase tracking-widest font-bold">
                Free delivery on orders above ₹1000
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
