import { Product } from '../types/Product';
import React from 'react';
import { useFavoritesStore } from '../stores/favorites';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const Favorites: React.FC = () => {
  const { items } = useFavoritesStore();
  const { dispatch } = useCart();

  const addToCart = (product: Product) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        product,
        size: 'M',       // set defaults or select in ProductCard
        color: 'Black',  // or get from state
        quantity: 1,
      },
    });
  };

  if (items.length === 0) {
    return (
      <div className="p-8 text-center text-slate-600 text-lg">
        You have no favorite products yet.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-slate-800">Your Favorites</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((product: Product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
