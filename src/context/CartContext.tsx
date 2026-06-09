import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useAuth } from "./AuthContext";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
  savedForLater: CartItem[];
  saveForLater: (item: CartItem) => void;
  moveToCart: (item: CartItem) => void;
  removeFromSaved: (id: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  
  // User-specific state with localStorage
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [savedForLater, setSavedForLater] = useState<CartItem[]>([]);

  // Load and save data based on current user
  useEffect(() => {
    if (user) {
      const userId = user.id;
      
      // Load user-specific data from localStorage
      const savedCart = localStorage.getItem(`shophub_cart_${userId}`);
      const savedWishlist = localStorage.getItem(`shophub_wishlist_${userId}`);
      const savedSaved = localStorage.getItem(`shophub_saved_${userId}`);

      setCart(savedCart ? JSON.parse(savedCart) : []);
      setWishlist(savedWishlist ? JSON.parse(savedWishlist) : []);
      setSavedForLater(savedSaved ? JSON.parse(savedSaved) : []);
    }
  }, [user]);

  // Save cart to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`shophub_cart_${user.id}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  // Save wishlist to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`shophub_wishlist_${user.id}`, JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  // Save savedForLater to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`shophub_saved_${user.id}`, JSON.stringify(savedForLater));
    }
  }, [savedForLater, user]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id && i.size === item.size && i.color === item.color);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.size === item.size && i.color === item.color
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const saveForLater = (item: CartItem) => {
    setSavedForLater((prev) => {
      const existing = prev.find((i) => i.id === item.id && i.size === item.size && i.color === item.color);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.size === item.size && i.color === item.color
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
    removeFromCart(item.id);
  };

  const moveToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id && i.size === item.size && i.color === item.color);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.size === item.size && i.color === item.color
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
    removeFromSaved(item.id);
  };

  const removeFromSaved = (id: number) => {
    setSavedForLater((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        savedForLater,
        saveForLater,
        moveToCart,
        removeFromSaved,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}