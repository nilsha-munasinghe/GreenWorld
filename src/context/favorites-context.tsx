import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@greenworld/favorite-plants';

type FavoritesContextValue = {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  favoritesLoading: boolean;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesLoading, setFavoritesLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadFavorites = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!active || !stored) return;
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.every(item => typeof item === 'string')) {
          setFavorites(parsed);
        }
      } catch {
        // Keep an empty favorites list if stored data is unavailable or invalid.
      } finally {
        if (active) setFavoritesLoading(false);
      }
    };

    loadFavorites();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (favoritesLoading) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)).catch(() => {
      // The current session still works if device storage is temporarily unavailable.
    });
  }, [favorites, favoritesLoading]);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites(current => current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id]);
  }, []);

  const value = useMemo(() => ({
    favorites,
    isFavorite,
    toggleFavorite,
    favoritesLoading,
  }), [favorites, isFavorite, toggleFavorite, favoritesLoading]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }
  return context;
}
