import { useState } from "react";
import { useCart } from "../context/CartContext";

const menuData = {
  "Ramen Bowls": [
    { name: "Black Garlic Tonkotsu", price: 15.99, img: "/images/black-garlic-tonkotsu.jpg", desc: "18-hour pork bone broth with roasted garlic oil, chashu, soft egg, and scallions." },
    { name: "Spicy Miso Ramen", price: 14.49, img: "/images/spicy-miso-ramen.jpg", desc: "Red miso blend with chili threads, corn, bamboo shoots, and soft-boiled egg." },
    { name: "Shoyu Ramen", price: 13.99, img: "/images/shoyu-ramen.jpg", desc: "Classic soy sauce broth with chashu, nori, bamboo shoots, and scallions." },
    { name: "Vegetarian Ramen", price: 12.99, img: "/images/vegetarian-ramen.jpg", desc: "Savory vegetable broth with tofu, corn, mushrooms, and spinach." },
  ],
  "Small Plates": [
    { name: "Chicken Gyoza", price: 7.99, img: "/images/chicken-gyoza.png", desc: "Pan-fried dumplings served with soy-vinegar dipping sauce." },
    { name: "Edamame", price: 5.99, img: "/images/edamame.jpg", desc: "Steamed young soybeans lightly salted." },
    { name: "Takoyaki", price: 8.99, img: "/images/takoyaki.png", desc: "Octopus balls drizzled with takoyaki sauce, mayo, and bonito flakes." },
  ],
  "Desserts": [
    { name: "Mochi Ice Cream", price: 6.49, img: "/images/mochi-ice-cream.jpg", desc: "Assorted flavors: matcha, red bean, mango, strawberry." },
    { name: "Dorayaki", price: 5.49, img: "/images/dorayaki.jpg", desc: "Sweet pancake sandwich filled with red bean paste." },
  ],
};

export default function Menu() {
  const { addToCart } = useCart();
  const [added, setAdded] = useState({});

  function handleAdd(name, price) {
    addToCart(name, price);
    setAdded((prev) => ({ ...prev, [name]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [name]: false })), 1500);
  }

  return (
    <>
      <section
        className="hero"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/MAIN-PIC.png') no-repeat center center / cover`
        }}
      >
        <div className="container">
          <p className="pill">ラーメン • 寿司 • 丼</p>
          <h1>Our Menu</h1>
          <p>Explore our authentic Japanese ramen and dishes.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {Object.entries(menuData).map(([category, items], ci) => (
            <div key={category} style={{ marginTop: ci === 0 ? 0 : "50px" }}>
              <h2>{category}</h2>
              <div className="grid-3">
                {items.map((item) => (
                  <article className="card" key={item.name}>
                    <img
                      src={item.img}
                      alt={item.name}
                      style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "6px", marginBottom: "12px" }}
                    />
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                    <p><strong>${item.price.toFixed(2)}</strong></p>
                    <button
                      className="btn"
                      style={{ marginTop: "10px", width: "100%" }}
                      onClick={() => handleAdd(item.name, item.price)}
                    >
                      {added[item.name] ? "✓ Added!" : "Add to Cart"}
                    </button>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}