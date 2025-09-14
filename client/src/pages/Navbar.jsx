import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function Navbar() {
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <h1>🛍 E-commerce</h1>

      <div className="menu">
        <Link to="/">🏠 Home</Link>
        <Link to="/checkout">💳 Checkout</Link>
      </div>

      <div className="carticon">
        <Link to="/cart">🛒 Cart</Link>
        {totalQuantity > 0 && <span>{totalQuantity}</span>}
      </div>
    </nav>
  );
}

export default Navbar;
