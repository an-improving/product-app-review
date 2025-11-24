import "./App.css";
import { ProductProvider } from "./context/ProductProvider";
import ProductList from "./ProductList";

function App() {
  return (
    <ProductProvider>
      <ProductList />
    </ProductProvider>
  );
}

export default App;
