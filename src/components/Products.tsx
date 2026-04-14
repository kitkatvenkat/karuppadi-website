import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import img1 from '../images/palm-jaggery01.jpg';


interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  desc: string;
  weight: string;
  rating: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Classic Village Karupadi",
    price: 349,
    image: img1,
    desc: "100% Pure & Traditional",
    weight: "500g",
    rating: 5
  },
  {
    id: 2,
    name: "Ginger (Sukku) Karupadi",
    price: 399,
    image: "https://images.unsplash.com/photo-1677146334971-3fb697b4060e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    desc: "Infused with medicinal herbs",
    weight: "500g",
    rating: 4.8
  },
  {
    id: 3,
    name: "Palm Sugar Granules",
    price: 450,
    image: "https://images.unsplash.com/photo-1649654317876-58fac5331cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    desc: "Easy-to-use crystalline form",
    weight: "400g",
    rating: 4.9
  },
  {
    id: 4,
    name: "Premium Block Karupadi",
    price: 699,
    image: "https://images.unsplash.com/photo-1677146334971-3fb697b4060e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    desc: "Export quality dark variety",
    weight: "1kg",
    rating: 5
  },
  {
    id: 5,
    name: "Spiced Palm Jaggery",
    price: 420,
    image: "https://images.unsplash.com/photo-1649654317876-58fac5331cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    desc: "With Cardamom & Pepper",
    weight: "500g",
    rating: 4.7
  },
  {
    id: 6,
    name: "Palm Syrup (Karupadi Paagu)",
    price: 280,
    image: "https://images.unsplash.com/photo-1677146334971-3fb697b4060e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    desc: "Perfect for tea and coffee",
    weight: "250ml",
    rating: 4.9
  }
];


export const Products: React.FC = () => {
  const navigate = useNavigate();
function onProductClick(product: Product) {
  console.log(product);
  navigate(`/user/products/${product.id}`);
}
  return (
    <div className="py-20 bg-[#FFF8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-[#2E2E2E] mb-4"
          >
            Our Natural Collection
          </motion.h2>
          <p className="text-[#2E2E2E]/60 max-w-2xl mx-auto">
            Choose from our range of traditionally prepared palm jaggery products, each packed with nutrients and authentic village flavor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div onClick={() => onProductClick(product)}>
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
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <Link to={`/user/products/${product.id}`} className="text-xl font-bold text-[#2E2E2E] leading-tight cursor-pointer hover:text-[#C68642] transition-colors">
                    {product.name}
                  </Link>
                  <div className="flex items-center gap-1 text-[#C68642]">
                    <Star size={14} fill="currentColor" />
                    <span className="text-xs font-bold">{product.rating}</span>
                  </div>
                </div>
                <p className="text-[#2E2E2E]/60 text-sm mb-6">{product.desc}</p>
                
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-xs text-[#2E2E2E]/40 block mb-1">Price</span>
                    <span className="text-2xl font-bold text-[#6B4F1D]">₹{product.price}</span>
                  </div>
                  <Link to={`/user/products/${product.id}`}>
                    <motion.span
                      whileTap={{ scale: 0.9 }}
                      className="inline-flex w-12 h-12 bg-[#2E2E2E] text-white rounded-full items-center justify-center hover:bg-[#6B4F1D] transition-colors shadow-lg cursor-pointer"
                    >
                      view
                    </motion.span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
