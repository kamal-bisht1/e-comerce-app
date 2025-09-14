
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementQty, decrementQty, removeFromCart } from "../store/cartSlice";

function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Total price calculate
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = async () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }

    // ✅ Razorpay integration
    const amount = totalAmount * 100; // paise me
    const currency = "INR";
    const receipt = "receipt#1"; // optional

    try {
      // ✅ Create order from backend
      const response = await fetch("http://localhost:5000/orders", {
        method: "POST",
        body: JSON.stringify({ amount, currency, receipt }),
        headers: { "Content-Type": "application/json" },
      });
      const order = await response.json();
      console.log("Order created:.......", order);

      // ✅ Razorpay checkout options
      const options = {
        key: "rzp_test_RGw63I9yf3GgG5", // your Test Key
        amount,
        currency,
        name: "My Store",
        description: "Test Transaction",
        order_id: order.id, // backend order id
        handler: function (response) {
          alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
          console.log("Payment ID:", response.razorpay_payment_id);
        },
        prefill: {
          name: "Kamal Singh",
          email: "kamal@example.com",
          contact: "9876543210",
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      // Payment failure handler
      rzp.on("payment.failed", function (response) {
        alert("Payment failed: " + response.error.description);
        console.error(response.error);
      });

      // ✅ Open Razorpay checkout
      rzp.open();
    } catch (err) {
      console.error("Order creation failed:", err);
      alert("Unable to create order. Please try again.");
    }
  };

  return (
    <div>
      <h2>Checkout</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              <h4>{item.name}</h4>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
              <button onClick={() => dispatch(decrementQty(item.id))}>-</button>
              <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{totalAmount}</h3>
          <button onClick={handlePayment}>Pay Now</button>
        </div>
      )}
    </div>
  );
}

export default Checkout;







// import React from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { incrementQty, decrementQty, removeFromCart } from "../store/cartSlice";
// function Checkout() {
//   const cartItems = useSelector(state => state.cart.items);
//   const dispatch = useDispatch();
//   // Total price calculate
//   const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
//   const handlePayment = () => {
//     if (cartItems.length === 0) {
//       alert("Cart is empty!");
//       return;
//     }

//     // ✅ Simulate payment success
//     alert(`Payment successful! Total amount paid: ₹${totalAmount}`);

//     // ✅ Clear cart after payment
//     // dispatch(clearCart());
//   };

//   return (
//     <div>
//       <h2>Checkout</h2>
//       {cartItems.length === 0 ? (
//         <p>Your cart is empty</p>
//       ) : (
//         <div>
//           {cartItems.map(item => (
//             <div key={item.id} style={{ marginBottom: "10px" }}>
//               <h4>{item.name}</h4>
//               <p>Price: ₹{item.price}</p>
//               <p>Quantity: {item.quantity}</p>
//               <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
//               <button onClick={() => dispatch(decrementQty(item.id))}>-</button>
//               <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
//             </div>
//           ))}
//           <h3>Total: ₹{totalAmount}</h3>
//           <button onClick={handlePayment}>Pay Now</button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Checkout;
