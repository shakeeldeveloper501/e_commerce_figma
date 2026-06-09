import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { products as initialProducts } from "../data/products";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  brand: string;
  image?: string;
  description?: string;
  stock?: number;
  rating?: number;
  reviews: number; 
  badge?: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  images?: string[];
}

interface ProductsContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: number, product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
  resetProducts: () => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => {
    // Load from localStorage if available
    const saved = localStorage.getItem("shophub_products");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  // Counter for next product ID
  const [nextId, setNextId] = useState<number>(() => {
    const saved = localStorage.getItem("shophub_next_id");
    if (saved) return parseInt(saved);
    // Get max ID from initial products and add 1
    return products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
  });

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem("shophub_products", JSON.stringify(products));
  }, [products]);

  // Save nextId to localStorage
  useEffect(() => {
    localStorage.setItem("shophub_next_id", nextId.toString());
  }, [nextId]);

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, { ...product, id: nextId }]);
    setNextId(nextId + 1);
  };

  const updateProduct = (id: number, updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...updatedProduct, id } : p))
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const getProductById = (id: number) => {
    return products.find((p) => p.id === id);
  };

  const resetProducts = () => {
    setProducts(initialProducts);
    const maxId = initialProducts.length > 0 ? Math.max(...initialProducts.map(p => p.id)) + 1 : 1;
    setNextId(maxId);
    localStorage.removeItem("shophub_products");
    localStorage.removeItem("shophub_next_id");
  };

  return (
    <ProductsContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct, getProductById, resetProducts }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductsProvider");
  }
  return context;
}