"use client";

import React, { createContext, useContext, useState } from "react";
import type { BhimaProduct } from "@/types/mybhima";

export interface CartItem {
  product: BhimaProduct;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addToBag: (product: BhimaProduct) => void;
  removeFromBag: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  selectedProduct: BhimaProduct | null;
  openProduct: (product: BhimaProduct) => void;
  closeProduct: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<BhimaProduct | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const addToBag = (product: BhimaProduct) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const removeFromBag = (productId: number) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromBag(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, i) => sum + i.product.finalPrice * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isBagOpen,
        openBag: () => setIsBagOpen(true),
        closeBag: () => setIsBagOpen(false),
        addToBag,
        removeFromBag,
        updateQuantity,
        selectedProduct,
        openProduct: (product) => setSelectedProduct(product),
        closeProduct: () => setSelectedProduct(null),
        toastMessage,
        showToast,
        totalItems,
        subtotal,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-[#631517] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] shadow-xl animate-bhima-fade-in"
        >
          {toastMessage}
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
