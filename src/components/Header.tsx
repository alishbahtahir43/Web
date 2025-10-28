import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onCartOpen: () => void;
  onFavoritesOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartOpen, onFavoritesOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { state } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">FS</span>
            </div>
            <span className="text-xl font-bold text-slate-800">FashionStore</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/men" className="text-slate-600 hover:text-slate-800 font-medium transition-colors">
              Men's Hoodies
            </Link>
            <Link to="/women" className="text-slate-600 hover:text-slate-800 font-medium transition-colors">
              Women's Hoodies
            </Link>
            <Link to="/kids" className="text-slate-600 hover:text-slate-800 font-medium transition-colors">
              Kids' Hoodies
            </Link>
            <Link to="/story" className="text-slate-600 hover:text-slate-800 font-medium transition-colors">
              Our Story
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onFavoritesOpen}
              className="relative p-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              <Heart className="w-5 h-5" />
              {state.favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {state.favoritesCount}
                </span>
              )}
            </button>
            <button
              onClick={onCartOpen}
              className="relative p-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {state.itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </div>
            </form>
            <nav className="flex flex-col space-y-2">
              <Link
                to="/men"
                className="px-3 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Men's Hoodies
              </Link>
              <Link
                to="/women"
                className="px-3 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Women's Hoodies
              </Link>
              <Link
                to="/kids"
                className="px-3 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Kids' Hoodies
              </Link>
              <Link
                to="/story"
                className="px-3 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Story
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;