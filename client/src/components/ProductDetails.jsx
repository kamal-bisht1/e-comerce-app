import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }
        const data = await response.json();

         // ✅ ProductList ke jaise price ko 400-1000 range me modify karna
      const updatedProduct = {
        ...data,
        price: Math.floor(Math.random() * 600) + 400, // 400-1000
      };

      setProduct(updatedProduct);

        
        // setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>No product found</p>;

  const totalPrice = product.price * quantity;

  // ✅ Remove/Delete Product
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      setDeleting(true);
      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete product");
      }
      alert("Product deleted successfully!");
      navigate("/products"); // ✅ Redirect back to product list
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} width="200" />
      <p>{product.description}</p>
      <p>
        <strong>Base Price:</strong> ${product.price}
      </p>

      {/* Quantity Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
        >
          -
        </button>
        <span>Qty: {quantity}</span>
        <button onClick={() => setQuantity((q) => q + 1)}>+</button>
      </div>

      {/* ✅ Real-time Updated Price */}
      <h3>Total Price: ${totalPrice}</h3>

      {/* ✅ Remove/Delete Button */}
      <button
        onClick={handleDelete}
        style={{
          marginTop: "20px",
          background: "red",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        disabled={deleting}
      >
        {deleting ? "Deleting..." : "Remove Product"}
      </button>
    </div>
  );
}

export default ProductDetail;
