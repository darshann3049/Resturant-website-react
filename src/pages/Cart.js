import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="section">
      <div className="container">
        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666", fontSize: "1.1rem" }}>
            Your cart is empty.
          </p>
        ) : (
          <>
            <div id="cart-items">
              {cart.map((item, index) => (
                <div className="card" key={item.name} style={{ marginBottom: "16px" }}>
                  <h3>{item.name}</h3>
                  <p>Price: ${item.price.toFixed(2)}</p>
                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(index)} className="btn">−</button>
                    <span style={{ margin: "0 14px", fontSize: "1.1rem" }}>{item.quantity}</span>
                    <button onClick={() => increaseQty(index)} className="btn">+</button>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ margin: "24px 0" }}>
              Total: ${total.toFixed(2)}
            </h3>

            <button className="btn" onClick={clearCart}>
              Clear Cart
            </button>
          </>
        )}
      </div>
    </section>
  );
}