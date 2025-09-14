import shopping from './shopping.webp';
function Product() {
    const amount = 5000;
    const currency = "INR";
    const receipt = "receipt#1";
    const paymenthandler = async (e) => {
        const response = await fetch("http://localhost:5000/orders", {
            method: "POST",
            body: JSON.stringify({
                amount,
                currency,
                receipt,
            }),
            headers: {
                "Content-Type": "application/json"
            }
        });
        const order = await response.json();
        console.log(order);


        // Razorpay checkout
        var options = {
            key: "rzp_test_RGw63I9yf3GgG5", // your Test Key ID
            amount,
            currency,
            name: "My Store",
            description: "Test Transaction",
            order_id: order.id,
            handler: function (response) {
                alert("Payment successful: " + response.razorpay_payment_id);
            },
            prefill: {
                name: "Kamal Singh",
                email: "kamal@example.com",
                contact: "9876543210"
            },
            theme: { color: "#3399cc" }
        };

        const rzp = new window.Razorpay(options);

        // Payment failure handler
        rzp.on('payment.failed', function (response) {
            alert("Payment failed: " + response.error.description);
            console.error(response.error);
        });

        // Open Razorpay checkout **only once**
        rzp.open();


    }





    return <div className='product'>
        <h2>tshirt</h2>
        <p>Solid blue Tshirt</p>
        <img src={shopping} alt="img not found" />
        <button onClick={paymenthandler}>Pay price</button>
    </div>
};
export default Product;