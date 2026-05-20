import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';

const ShopContext = createContext();

const initialState = {
  cart: [],
  wishlist: [],
  theme: 'light',
};

function reducer(state, action) {
  switch (action.type) {

    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, qty: 1 }] };
    }

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.id !== action.payload) };

    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart.map(i =>
          i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i
        ).filter(i => i.qty > 0),
      };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'TOGGLE_WISHLIST': {
      const inWishlist = state.wishlist.find(i => i.id === action.payload.id);
      if (inWishlist) {
        return { ...state, wishlist: state.wishlist.filter(i => i.id !== action.payload.id) };
      }
      return { ...state, wishlist: [...state.wishlist, action.payload] };
    }

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };

    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [toast, setToast] = useState(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('shopsense');
      if (saved) {
        dispatch({ type: 'LOAD_STATE', payload: JSON.parse(saved) });
      }
    } catch (e) {}
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('shopsense', JSON.stringify(state));
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    showToast('Added to cart!');
  };

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const updateQty = (id, qty) => {
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const toggleWishlist = (product) => {
    const inWishlist = state.wishlist.find(i => i.id === product.id);
    dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    showToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist ❤️');
  };

  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });

  const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <ShopContext.Provider value={{
      ...state,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      toggleTheme,
      cartCount,
      cartTotal,
      toast,
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
