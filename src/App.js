// App.js
import './App.css';
import { Routes, Route } from "react-router-dom";
import Cart from "./components/Cart";
import CartItems from "./components/CartItems";
import Product from './components/Products';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Cart />} />
      <Route path="/CartItems" element={<CartItems />} />
    </Routes>
  );
}

export default App;
