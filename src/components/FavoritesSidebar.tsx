import React from 'react';
import { X, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

interface FavoritesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const FavoritesSidebar: React.FC<FavoritesSidebarProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useCart();

  const removeFromFavorites = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_FAVORITES', payload: productId });
  };

  const addToCart = (product: any) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        product,
        size: product.sizes[0],
        color: product.colors[0],
        quantity: 1,
      },
    });
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          isOpen ? 'opacity-50' : 'opacity-0'
        }`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold text-slate-800 flex items-center">
              <Heart className="w-5 h-5 mr-2 text-red-500" />
              Favorites
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Favorites Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {state.favorites.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Heart className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-gray-500 mb-2">No favorites yet</p>
                <p className="text-sm text-gray-400">Add some hoodies to your favorites</p>
              </div>
            ) : (
              <div className="space-y-4">
                {state.favorites.map((product) => (
                  <div key={product.id} className="flex items-center space-x-4 border-b pb-4">
                    <Link to={`/product/${product.id}`} onClick={onClose}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg hover:opacity-80 transition-opacity"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link to={`/product/${product.id}`} onClick={onClose}>
                        <h3 className="font-medium text-slate-800 hover:text-amber-600 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-600 capitalize">{product.category}</p>
                      <p className="font-semibold text-slate-800">${product.price}</p>
                    </div>
                    <div className="flex flex-col space-y-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="p-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors"
                        title="Add to Cart"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeFromFavorites(product.id)}
                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        title="Remove from Favorites"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {state.favorites.length > 0 && (
            <div className="border-t p-4">
              <p className="text-center text-gray-600 mb-4">
                {state.favorites.length} item{state.favorites.length !== 1 ? 's' : ''} in favorites
              </p>
              <button
                onClick={onClose}
                className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-900 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FavoritesSidebar;