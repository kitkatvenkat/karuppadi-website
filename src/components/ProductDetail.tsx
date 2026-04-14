import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Leaf, Heart, Minus, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link ,useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  desc: string;
  weight: string;
  rating: number;
  longDesc?: string;
  benefits?: string[];
}

interface ProductDetailProps {
  product: Product;
  onBack?: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  const [quantity, setQuantity] = React.useState(1);

  const longDescription = product.longDesc || "Our premium Karupadi is prepared using the traditional methods passed down through generations. Sourced from the finest Palmyra trees in the heart of South India, this palm jaggery is 100% natural, unrefined, and free from any chemical additives. It retains all the natural minerals and vitamins, making it a healthy and delicious alternative to refined sugar.";
  
  const benefits = product.benefits || [
    "Rich in Iron and Magnesium",
    "Natural Detoxifier for the body",
    "Low Glycemic Index",
    "No Artificial Preservatives",
    "Boosts Immunity and Digestion"
  ];
  const navigate =useNavigate()
  const handleAddToCart = () => {
    // const role = localStorage.getItem("user_role");
    // if (role !== "USER") {
    //   navigate("/login");
    //   return;
    // }
    onAddToCart(product, quantity);
  };

  return (
    <div className="bg-[#FFF8EE] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link 
          to="/user/products"
          className="inline-flex items-center gap-2 text-[#6B4F1D] font-bold mb-12 hover:gap-3 transition-all group"
        >
          <ArrowLeft size={20} /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Product Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-[#6B4F1D]/5 rounded-[3rem] -rotate-2" />
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-white aspect-square">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-[#C68642]/10 text-[#C68642] px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                  {product.weight}
                </span>
                <div className="flex items-center gap-1 text-[#C68642]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                  ))}
                  <span className="text-sm font-bold ml-1 text-[#2E2E2E]">{product.rating}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#2E2E2E] mb-4">{product.name}</h1>
              <p className="text-3xl font-bold text-[#6B4F1D]">₹{product.price}</p>
            </div>

            <p className="text-[#2E2E2E]/70 leading-relaxed text-lg">
              {longDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-[#2E2E2E]/80">
                  <div className="w-6 h-6 rounded-full bg-[#6B4F1D] flex items-center justify-center text-white flex-shrink-0">
                    <Leaf size={12} />
                  </div>
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-[#6B4F1D]/10">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Quantity Selector */}
                <div className="flex items-center bg-white rounded-full border border-[#6B4F1D]/20 p-2">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#FFF8EE] transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#FFF8EE] transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAddToCart()}
                  className="flex-1 w-full bg-[#6B4F1D] text-white py-4 px-8 rounded-full font-bold flex items-center justify-center gap-3 shadow-xl shadow-[#6B4F1D]/20 hover:bg-[#2E2E2E] transition-all"
                >
                  <ShoppingCart size={20} /> Add to Cart • ₹{product.price * quantity}
                </motion.button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#6B4F1D]/10">
              <div className="text-center">
                <ShieldCheck className="mx-auto text-[#C68642] mb-2" size={24} />
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#2E2E2E]/50">Quality Assured</p>
              </div>
              <div className="text-center">
                <Heart className="mx-auto text-[#C68642] mb-2" size={24} />
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#2E2E2E]/50">Health Friendly</p>
              </div>
              <div className="text-center">
                <Leaf className="mx-auto text-[#C68642] mb-2" size={24} />
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#2E2E2E]/50">Eco-Friendly</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
