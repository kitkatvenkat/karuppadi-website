import React from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail, MessageSquare } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export const Contact: React.FC = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // alert("Message sent! We'll get back to you soon.");
    toast.success("Message sent! We'll get back to you soon.", {
    position: "top-right",
    autoClose: 3000, // 3 seconds
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
  });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-20 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl font-bold text-[#2E2E2E] mb-6">Get in Touch</h2>
            <p className="text-[#2E2E2E]/60 mb-12 text-lg">
              Have questions about our products or want to know more about our traditional process? We'd love to hear from you.
            </p>

            <div className="space-y-8">
              {[
                { icon: <MapPin />, title: "Visit Us", content: "134,puthumanai pallivasal street, Udangudi, Tamil Nadu, India - 628 203" },
                { icon: <Phone />, title: "Call Us", content: "+91 63806 29393" },
                // { icon: <Mail />, title: "Email Us", content: "hello@karupadi.com" },
                { icon: <MessageSquare />, title: "WhatsApp", content: "+91 63806 29393" }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex gap-6 items-start"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#6B4F1D] text-white flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2E2E2E] mb-1">{item.title}</h3>
                    <p className="text-[#2E2E2E]/60">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-[#6B4F1D]/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#2E2E2E] mb-2 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[#FFF8EE] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#C68642] outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#2E2E2E] mb-2 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-[#FFF8EE] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#C68642] outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#2E2E2E] mb-2 uppercase tracking-wider">Your Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-[#FFF8EE] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#C68642] outline-none transition-all resize-none"
                  placeholder="Tell us what's on your mind..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#6B4F1D] text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-[#6B4F1D]/20 hover:bg-[#2E2E2E] transition-all"
              >
                Send Message <Send size={20} />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
            <ToastContainer />

    </div>
  );
};
