// import Main from "./pages/Index";
// import { Routes } from "react-router"
import Counter from "./pages/Card";
import { CartProvider } from "./pages/CardComponent";
import ProductCard from "./pages/ProductCard";

function App() {
  return (
    <>
      <Counter />

      <CartProvider>
        <ProductCard />
      </CartProvider>
    </>
  );
}

export default App;
