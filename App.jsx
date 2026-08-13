import React from "react";
import "./App.css";

const products = [
  {
    category: "Electronics",
    name: "Product 1",
    price: 10,
  },
  {
    category: "Home",
    name: "Product 2",
    price: 20,
  },
  {
    category: "Garden",
    name: "Product 3",
    price: 30,
  },
  {
    category: "Sports",
    name: "Product 4",
    price: 40,
  },
];

function HeroIcon() {
  return (
    <div className="hero-icon">
      <div className="top-layer"></div>
      <div className="middle-layer"></div>
      <div className="bottom-layer"></div>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <p className="category">{product.category}</p>

      <h3>{product.name}</h3>

      <p className="price">${product.price}</p>

      <button className="buy-btn">Buy Now</button>
    </div>
  );
}

function App() {
  return (
    <div className="app">

    

      {/* Navbar */}
      <nav className="navbar">

        <div className="logo">
          ShopEasy
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="login-btn">
          Login
        </button>

      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <h1>Find products you love</h1>

          <p>
            Discover our latest products at amazing prices!
          </p>

          <button className="shop-btn">
            Shop Now
          </button>

        </div>

        <div className="hero-visual">
          <HeroIcon />
        </div>

      </section>

      {/* Products */}
      <section className="products-section" id="products">

        <div className="products-container">

          {products.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default App;