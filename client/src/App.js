import Product from "./components/Product";
import "./App.css";
import Productlist from "./components/Produclist";
import ProductDetails from "./components/ProductDetails";
import { Route, Routes } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";
import Checkout from "./components/Checkout";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Productlist />} />
          <Route path="/products/:id" element={<ProductDetails />} />
           <Route path="checkout" element={<Checkout/>}/>
      </Routes>
      <Footer />
    </>
  );
}
export default App;
