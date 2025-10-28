import { create } from 'zustand';
import { Product } from '../types/Product';

interface FavoritesState {
  items: Product[];
  addFavorite: (product: Product) => void;
  removeFavorite: (productId: string) => void;
}

export const useFavoritesStore = create<FavoritesState>((set) => ({
  items: [],
  addFavorite: (product) =>
    set((state) => ({
      items: [...state.items, product],
    })),
  removeFavorite: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    })),
}));
