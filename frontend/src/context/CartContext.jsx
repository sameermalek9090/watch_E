import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCookie, useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState('0.00');
  const [cartItemCount, setCartItemCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const fetchCart = async () => {
    try {
      const response = await fetch('/api/cart/');
      if (response.ok) {
        const data = await response.json();
        setCartItems(data.cart_items);
        setTotalPrice(data.total_price);
        setCartItemCount(data.cart_item_count);
      }
    } catch (err) {
      console.error('Failed to load shopping bag items', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await fetch(`/api/cart/add/${productId}/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '',
        },
        body: JSON.stringify({ quantity }),
      });
      if (response.ok) {
        const data = await response.json();
        setCartItems(data.cart_items);
        setTotalPrice(data.total_price);
        setCartItemCount(data.cart_item_count);
        setCartOpen(true);
        return { success: true };
      } else {
        const errData = await response.json();
        return { success: false, error: errData.error };
      }
    } catch (err) {
      console.error(err);
      return { success: false, error: 'Connection error' };
    }
  };

  const updateCart = async (productId, quantity) => {
    try {
      const response = await fetch(`/api/cart/update/${productId}/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '',
        },
        body: JSON.stringify({ quantity }),
      });
      if (response.ok) {
        const data = await response.json();
        setCartItems(data.cart_items);
        setTotalPrice(data.total_price);
        setCartItemCount(data.cart_item_count);
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await fetch(`/api/cart/remove/${productId}/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '',
        },
      });
      if (response.ok) {
        const data = await response.json();
        setCartItems(data.cart_items);
        setTotalPrice(data.total_price);
        setCartItemCount(data.cart_item_count);
        return { success: true };
      }
    } catch (err) {
      console.error(err);
    }
    return { success: false };
  };

  const clearCartLocally = () => {
    setCartItems([]);
    setTotalPrice('0.00');
    setCartItemCount(0);
  };

  return (
    <CartContext.Provider value={{ cartItems, totalPrice, cartItemCount, loading, cartOpen, setCartOpen, fetchCart, addToCart, updateCart, removeFromCart, clearCartLocally }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
