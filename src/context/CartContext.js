import { createContext, useContext, useState, useEffect } from "react";
import { getCart, saveCart, clearRemoteCart } from "../services/api";

const CartContext = createContext();
const SESSION_KEY = "tokyoRamenSessionId";

function getSessionId() {
  let sessionId = localStorage.getItem(SESSION_KEY);

  if (!sessionId) {
    sessionId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    localStorage.setItem(SESSION_KEY, sessionId);
  }

  return sessionId;
}

export function CartProvider({ children }) {
  const [sessionId] = useState(getSessionId);
  const [cartLoading, setCartLoading] = useState(true);
  const [cartError, setCartError] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    getCart(sessionId)
      .then((remoteCart) => {
        const remoteItems = remoteCart.items || [];
        setCart(remoteItems);
        localStorage.setItem("cart", JSON.stringify(remoteItems));
      })
      .catch((error) => setCartError(error.message))
      .finally(() => setCartLoading(false));
  }, [sessionId]);

  function persistCart(nextCart) {
    localStorage.setItem("cart", JSON.stringify(nextCart));
    saveCart(sessionId, nextCart).catch((error) => setCartError(error.message));
  }

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.menuItemId === item._id);
      let nextCart;

      if (existing) {
        nextCart = prev.map((cartItem) =>
          cartItem.menuItemId === item._id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        nextCart = [
          ...prev,
          {
            menuItemId: item._id,
            name: item.name,
            price: item.price,
            quantity: 1,
          },
        ];
      }

      persistCart(nextCart);
      return nextCart;
    });
  }

  function increaseQty(index) {
    setCart((prev) => {
      const nextCart = prev.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity + 1 } : item
      );
      persistCart(nextCart);
      return nextCart;
    });
  }

  function decreaseQty(index) {
    setCart((prev) => {
      const updated = prev.map((item, i) =>
        i === index ? { ...item, quantity: item.quantity - 1 } : item
      );
      const nextCart = updated.filter((item) => item.quantity > 0);
      persistCart(nextCart);
      return nextCart;
    });
  }

  function clearCart() {
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));
    clearRemoteCart(sessionId).catch((error) => setCartError(error.message));
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartLoading,
        cartError,
        sessionId,
        setCart,
        addToCart,
        increaseQty,
        decreaseQty,
        clearCart,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
