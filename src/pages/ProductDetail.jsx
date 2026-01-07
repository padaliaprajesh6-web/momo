import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = `ShoeFlex | Product ${id}`;

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="page">Loading product...</p>;
  if (!product) return <p className="page">Product not found!</p>;

  return (
    <section className="page">
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} style={{ maxWidth: "300px" }} />
      <h2>${product.price}</h2>
      <p>{product.description}</p>
      <p><strong>Category:</strong> {product.category}</p>
    </section>
  );
};

export default ProductDetail;
