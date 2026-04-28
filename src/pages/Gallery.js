const images = [
  { src: "/images/chowmein-noodles.png", alt: "Chowmein Noodles" },
  { src: "/images/omakase-sushi.png", alt: "Omakase Sushi" },
  { src: "/images/noodle-pull.png", alt: "Noodle Pull" },
  { src: "/images/shrimp-ramen.png", alt: "Shrimp Ramen" },
  { src: "/images/french-fries.png", alt: "French Fries" },
  { src: "/images/chicken-gyoza.png", alt: "Chicken Gyoza" },
];

export default function Gallery() {
  return (
    <section className="section">
      <div className="container">
        <h1>Ramen Gallery</h1>
        <p className="muted">A glimpse into our kitchen and favorite dishes.</p>
        <div className="gallery-grid">
          {images.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} />
          ))}
        </div>
      </div>
    </section>
  );
}