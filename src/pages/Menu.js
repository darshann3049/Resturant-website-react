import { useEffect, useMemo, useState } from "react";
import { useCart } from "../context/CartContext";
import { getMenuItems } from "../services/api";

export default function Menu() {
  const { addToCart } = useCart();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState({});

  useEffect(() => {
    getMenuItems()
      .then((items) => setMenuItems(items.filter((item) => item.available)))
      .catch((apiError) => setError(apiError.message))
      .finally(() => setLoading(false));
  }, []);

  const menuData = useMemo(() => {
    return menuItems.reduce((groups, item) => {
      const category = item.category || "Menu";
      return {
        ...groups,
        [category]: [...(groups[category] || []), item],
      };
    }, {});
  }, [menuItems]);

  function handleAdd(item) {
    addToCart(item);
    setAdded((prev) => ({ ...prev, [item._id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [item._id]: false })), 1500);
  }

  return (
    <>
      <section
        className="hero"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/MAIN-PIC.png') no-repeat center center / cover`,
        }}
      >
        <div className="container">
          <p className="pill">Ramen - Sushi - Donburi</p>
          <h1>Our Menu</h1>
          <p>Explore our authentic Japanese ramen and dishes.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading && <p className="muted">Loading menu from MongoDB...</p>}
          {error && <p className="muted">Menu unavailable: {error}</p>}

          {!loading &&
            !error &&
            Object.entries(menuData).map(([category, items], ci) => (
              <div key={category} style={{ marginTop: ci === 0 ? 0 : "50px" }}>
                <h2>{category}</h2>
                <div className="grid-3">
                  {items.map((item) => (
                    <article className="card" key={item._id}>
                      <img
                        src={item.img}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "200px",
                          objectFit: "cover",
                          borderRadius: "6px",
                          marginBottom: "12px",
                        }}
                      />
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
                      <p>
                        <strong>${item.price.toFixed(2)}</strong>
                      </p>
                      <button
                        className="btn"
                        style={{ marginTop: "10px", width: "100%" }}
                        onClick={() => handleAdd(item)}
                      >
                        {added[item._id] ? "Added!" : "Add to Cart"}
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
