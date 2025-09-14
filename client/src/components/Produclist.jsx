import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cart.items);
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("https://dummyjson.com/products?limit=100");
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      // setProducts(data.products);

      const updatedProducts = data.products.map(product => ({
  ...product,
  price: Math.floor(Math.random() * 600) + 400, // 400-1000
}));

setProducts(updatedProducts);

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return (
    <div>
      <p style={{ color: "red" }}>Error: {error}</p>
      <button onClick={fetchProducts}>Retry</button>
    </div>
  );

  return (
    <div className="product-list-wrapper">
      <h2>Product List</h2>
      <div className="product-list-container">
        {products.map(product => {
          const inCart = cartItems.find(item => item.id === product.id);

          return (
            <div key={product.id} className="product-card">
              <div onClick={() => navigate(`/products/${product.id}`)}>
                <img src={product.thumbnail} alt={product.title} />
                <h4>{product.title}</h4>
                <p>Price: ₹{product.price}</p>
              </div>

              {inCart ? (
                <button
                  onClick={() => dispatch(removeFromCart(product.id))}
                  className="delete-button"
                >
                  Delete from Cart
                </button>
              ) : (
                <button
                  onClick={() =>
                    dispatch(addToCart({
                      id: product.id,
                      name: product.title,
                      price: product.price,
                      thumbnail: product.thumbnail,
                    }))
                  }
                  className={`add-button ${inCart ? "disabled" : ""}`}
                  disabled={!!inCart}
                >
                  {inCart ? "Added" : "Add to Cart"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;

/* Extra commented code remains unchanged below */
/* ... all your commented code blocks are still here ... */
