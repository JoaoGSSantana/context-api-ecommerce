import { createContext, useContext, useState } from "react";
import initialCartProducts from "../data/cart";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [isCartOpen, setCartOpen] = useState(false);
  const [products, setProducts] = useState(initialCartProducts);

  const count = products.reduce((total, product) => {
    return total + product.qty;
  }, 0);

  const subtotal = products
    .reduce((sum, it) => sum + it.price * it.qty, 0)
    .toFixed(2);

  const addToCart = (product) => {
    // Lógica simples: se já existe, incrementa; caso contrário, adiciona com qty:1
    setProducts((oldState) => {
      const idx = oldState.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        const next = [...oldState];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...oldState,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    // Lógica simples: se o item possui qty: 1 remove do carrinho, se não decrementa
    setProducts((oldState) => {
      const idx = oldState.findIndex((i) => i.id === productId);
      if (idx >= 0 && oldState[idx].qty > 1) {
        const next = [...oldState];
        next[idx] = { ...next[idx], qty: next[idx].qty - 1 };
        return next;
      }

      return oldState.filter((p) => p.id !== productId);
    });
  };

  return (
    <CartContext.Provider
      value={{
        products,
        count,
        subtotal,
        isCartOpen,
        addToCart,
        removeFromCart,
        setCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  return useContext(CartContext);
};
