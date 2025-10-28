import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Product } from '../types/Product';

const CategoryPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const category = location.pathname.substring(1); // Remove the leading slash
  const { dispatch } = useCart();

  const handleAddToCart = (product: Product) => {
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

  const filteredProducts = products.filter(
    product => product.category === category
  );

  const categoryTitle = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';
  
  // Define collections for each category
  const collections = {
    men: [
      {
        name: 'Classic Collection',
        description: 'Timeless designs for everyday comfort',
        products: filteredProducts.filter(p => p.name.includes('Classic') || p.name.includes('Premium'))
      },
      {
        name: 'Athletic Collection',
        description: 'Performance hoodies for active lifestyle',
        products: filteredProducts.filter(p => p.name.includes('Athletic') || p.name.includes('Zip'))
      },
      {
        name: 'Casual Collection',
        description: 'Relaxed fit hoodies for casual wear',
        products: filteredProducts.filter(p => !p.name.includes('Classic') && !p.name.includes('Athletic') && !p.name.includes('Premium') && !p.name.includes('Zip'))
      }
    ],
    women: [
      {
        name: 'Comfort Collection',
        description: 'Ultra-soft hoodies for maximum comfort',
        products: filteredProducts.filter(p => p.name.includes('Comfort') || p.name.includes('Oversized'))
      },
      {
        name: 'Fashion Collection',
        description: 'Trendy hoodies for style-conscious women',
        products: filteredProducts.filter(p => p.name.includes('Fashion') || p.name.includes('Cropped'))
      },
      {
        name: 'Vintage Collection',
        description: 'Retro-inspired designs with modern comfort',
        products: filteredProducts.filter(p => p.name.includes('Vintage') || p.name.includes('Tie-Dye'))
      }
    ],
    kids: [
      {
        name: 'Fun Collection',
        description: 'Colorful and playful designs for kids',
        products: filteredProducts.filter(p => p.name.includes('Fun') || p.name.includes('Print'))
      },
      {
        name: 'Adventure Collection',
        description: 'Durable hoodies for active kids',
        products: filteredProducts.filter(p => p.name.includes('Adventure') || !p.name.includes('Fun'))
      },
      {
        name: 'Fantasy Collection',
        description: 'Magical designs that spark imagination',
        products: filteredProducts.filter(p => p.name.includes('Unicorn') || p.name.includes('Rainbow'))
      }
    ]
  };

  const currentCollections = collections[category as keyof typeof collections] || [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Previous Page</span>
        </button>
        
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            {categoryTitle}'s Hoodies
          </h1>
          <p className="text-lg text-gray-600">
            Discover our premium collections designed for {category}
          </p>
        </div>

        {/* Collections */}
        {currentCollections.length > 0 ? (
          <div className="space-y-16">
            {currentCollections.map((collection, index) => (
              <div key={index}>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">{collection.name}</h2>
                  <p className="text-gray-600">{collection.description}</p>
                </div>
                
                {collection.products.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {collection.products.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Coming soon...</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;