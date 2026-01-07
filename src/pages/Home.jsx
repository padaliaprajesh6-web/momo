import React, { useEffect, useState } from "react";
import ShoeCard from "../components/ShoeCard";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "ShoeFlex | Home";

    fetch("https://fakestoreapi.com/products") // fetch all products
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section className="page">
      <h1>Our Product Collection</h1>
      <p className="subtitle">
        Explore the latest products, handpicked for style and comfort.
      </p>
      <br />
      <br />
      

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="shoe-grid">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="product-link"
            >
              <ShoeCard shoe={product} />
              <div className="product-details">
                <span className="category">{product.category}</span>
                <h3 className="title">
                  {product.title.length > 30
                    ? product.title.slice(0, 30) + "..."
                    : product.title}
                </h3>
                <p className="price">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;
