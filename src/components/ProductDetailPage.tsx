import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProductDetail } from './ProductDetail';
import { products } from './Products';
import { useCart } from '../context/CartContext';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(id));
  

  if (!product) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold text-[#2E2E2E] mb-4">Product not found</h2>
        <Link to="/user/products" className="text-[#C68642] font-semibold hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <ProductDetail
      product={product}
      onAddToCart={(p, qty) => {
        addToCart(p, qty);
        alert(`Added ${qty} x ${p.name} to cart!`);
      }}
    />
  );
};
