import { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";

export default function Cart() {
  const {
    cart,
    cartLoading,
    cartError,
    sessionId,
    increaseQty,
    decreaseQty,
    clearCart,
    setCart,
  } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function handlePlaceOrder(event) {
    event.preventDefault();
    setPlacingOrder(true);
    setOrderMessage("");

    try {
      const order = await createOrder({
        sessionId,
        customerName,
        customerEmail,
        items: cart,
      });

      setCart([]);
      localStorage.setItem("cart", JSON.stringify([]));
      setCustomerName("");
      setCustomerEmail("");
      setOrderMessage(`Order placed! Confirmation: ${order._id}`);
    } catch (error) {
      setOrderMessage(error.message);
    } finally {
      setPlacingOrder(false);
    }
  }

  return (
    <section className="section">
      <div className="container">
        <h2>Your Cart</h2>
        {cartLoading && <p className="muted">Syncing cart with MongoDB...</p>}
        {cartError && <p className="muted">Cart sync issue: {cartError}</p>}

        {cart.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666", fontSize: "1.1rem" }}>
            Your cart is empty.
          </p>
        ) : (
          <>
            <div id="cart-items">
              {cart.map((item, index) => (
                <div className="card" key={item.menuItemId || item.name} style={{ marginBottom: "16px" }}>
                  <h3>{item.name}</h3>
                  <p>Price: ${item.price.toFixed(2)}</p>
                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(index)} className="btn">
                      -
                    </button>
                    <span style={{ margin: "0 14px", fontSize: "1.1rem" }}>{item.quantity}</span>
                    <button onClick={() => increaseQty(index)} className="btn">
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ margin: "24px 0" }}>Total: ${total.toFixed(2)}</h3>

            <button className="btn" onClick={clearCart}>
              Clear Cart
            </button>

            <form className="contact-form checkout-form" onSubmit={handlePlaceOrder}>
              <h3>Checkout</h3>
              <label htmlFor="customerName">Name</label>
              <input
                id="customerName"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                required
              />

              <label htmlFor="customerEmail">Email</label>
              <input
                id="customerEmail"
                type="email"
                value={customerEmail}
                onChange={(event) => setCustomerEmail(event.target.value)}
              />

              <button className="btn" type="submit" disabled={placingOrder}>
                {placingOrder ? "Placing Order..." : "Place Order"}
              </button>
            </form>

            {orderMessage && <p className="muted">{orderMessage}</p>}
          </>
        )}
      </div>
    </section>
  );
}
