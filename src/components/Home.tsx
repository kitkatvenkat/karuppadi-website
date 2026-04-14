import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, ShieldCheck, Heart, ShoppingCart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import img1 from '../images/palm-jaggery01.jpg';

const featuredProducts = [
  {
    id: 1,
    name: "Classic Village Karupadi",
    price: 349,
    image: img1,
    weight: "500g",
  },
  {
    id: 2,
    name: "Ginger (Sukku) Karupadi",
    price: 399,
    image: "https://images.unsplash.com/photo-1677146334971-3fb697b4060e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    weight: "500g",
  },
  {
    id: 3,
    name: "Palm Sugar Granules",
    price: 450,
    image: "https://images.unsplash.com/photo-1649654317876-58fac5331cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    weight: "400g",
  }
];

export const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1744358399532-9769248a6d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxtJTIwdHJlZSUyMGxhbmRzY2FwZSUyMHZpbGxhZ2V8ZW58MXx8fHwxNzY5ODM4NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Traditional Palm Tree Landscape"
            className="w-full h-full object-cover opacity-30 grayscale-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFF8EE] via-[#FFF8EE]/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-[#C68642] font-semibold tracking-widest uppercase text-sm mb-4 block">
              100% Organic & Pure
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-[#2E2E2E] leading-tight mb-6">
              Pure Traditional <br />
              <span className="text-[#6B4F1D]">Karupadi</span> – From Village to You
            </h1>
            <p className="text-lg text-[#2E2E2E]/80 mb-10 leading-relaxed max-w-lg"><b>Sri Ram Traders </b>
              Experience the soul of South Indian tradition with our premium palm jaggery. Hand-crafted using century-old methods, free from chemicals and preservatives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/user/products">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block bg-[#6B4F1D] text-[#FFF8EE] px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-xl shadow-[#6B4F1D]/20 hover:bg-[#2E2E2E] transition-all cursor-pointer"
                >
                  Shop Now <ArrowRight size={20} />
                </motion.span>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-[#6B4F1D] text-[#6B4F1D] px-8 py-4 rounded-full font-bold hover:bg-[#6B4F1D] hover:text-[#FFF8EE] transition-all"
              >
                Our Process
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Leaf className="text-[#C68642]" size={32} />,
                title: "100% Natural",
                desc: "No artificial colors, flavors, or chemicals. Just pure palm sap extract."
              },
              {
                icon: <ShieldCheck className="text-[#C68642]" size={32} />,
                title: "Chemical Free",
                desc: "Traditional processing ensures no sulfur or bleaching agents are used."
              },
              {
                icon: <Heart className="text-[#C68642]" size={32} />,
                title: "Health First",
                desc: "Rich in minerals and antioxidants, a perfect healthy alternative to sugar."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center p-8 rounded-2xl border border-[#6B4F1D]/5 hover:shadow-2xl hover:shadow-[#6B4F1D]/10 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-[#FFF8EE] rounded-full flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#2E2E2E]">{feature.title}</h3>
                <p className="text-[#2E2E2E]/60">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-[#FFF8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#C68642] font-semibold tracking-widest uppercase text-sm mb-4 block">Our Bestsellers</span>
              <h2 className="text-4xl font-bold text-[#2E2E2E]">Featured Products</h2>
            </motion.div>
            <Link to="/user/products">
              <motion.span
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-[#6B4F1D] font-bold group cursor-pointer"
              >
                View All Collection <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                <Link to={`/user/products/${product.id}`} className="block relative h-64 overflow-hidden cursor-pointer group">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#6B4F1D]">
                    {product.weight}
                  </div>
                </Link>
                <div className="p-8">
                  <Link to={`/user/products/${product.id}`}>
                    <h3 className="text-xl font-bold text-[#2E2E2E] mb-4 cursor-pointer hover:text-[#C68642] transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#6B4F1D]">₹{product.price}</span>
                    <Link to={`/user/products/${product.id}`}>
                      <motion.span
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="inline-block bg-[#2E2E2E] text-white p-3 rounded-full hover:bg-[#6B4F1D] transition-colors cursor-pointer"
                      >
                        <ShoppingCart size={20} />
                      </motion.span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlight */}
      <section className="py-24 bg-[#FFF8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="absolute -inset-4 bg-[#C68642]/10 rounded-3xl rotate-3" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1649654317876-58fac5331cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwZGFyayUyMGZvb2QlMjBwaG90b2dyYXBoeSUyMGJyb3duJTIwc3VnYXJ8ZW58MXx8fHwxNzY5ODM4NzExfDA"
                alt="Karupadi Product"
                className="relative rounded-3xl shadow-2xl w-full aspect-square object-cover"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className="text-4xl font-bold text-[#2E2E2E] mb-6">Why our Karupadi is different?</h2>
              <div className="space-y-6">
                <p className="text-[#2E2E2E]/70 leading-relaxed">
                  Our Karupadi is sourced directly from small village clusters in Southern India where the art of palm jaggery making is still a way of life. We ensure that every batch is checked for purity and quality.
                </p>
                <ul className="space-y-4">
                  {['Sourced from premium Palmyra trees', 'Hand-crafted by local artisans', 'No refined sugar added', 'Authentic earthy flavor'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium text-[#6B4F1D]">
                      <div className="w-2 h-2 rounded-full bg-[#C68642]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/user/products"
                  className="mt-8 inline-flex items-center gap-2 text-[#C68642] font-bold group"
                >
                  Learn more about our heritage <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
