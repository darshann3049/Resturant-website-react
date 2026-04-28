import { Link } from "react-router-dom";

export default function Home() {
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
          <h1>Tokyo Ramen Bar</h1>
          <p>Authentic Japanese ramen crafted with care and tradition.</p>
          <div style={{ marginTop: "30px" }}>
            <Link className="btn" to="/menu">View Menu</Link>
            <Link className="btn btn-ghost" to="/contact">Find Us</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Customer Favorites</h2>
          <div className="grid-3">
            <article className="card">
              <h3>Tonkotsu Ramen</h3>
              <p>Rich pork broth, chashu pork, soft egg.</p>
              <p><strong>$13.99</strong></p>
            </article>
            <article className="card">
              <h3>Spicy Miso Ramen</h3>
              <p>Spicy miso broth with bamboo shoots.</p>
              <p><strong>$14.49</strong></p>
            </article>
            <article className="card">
              <h3>Chicken Katsu</h3>
              <p>Crispy fried chicken with rice.</p>
              <p><strong>$12.99</strong></p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}