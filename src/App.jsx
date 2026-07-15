import { useState } from "react";
import products from "./data/product";



function App() {
  const [cart, setCart] = useState(products)
  
  return (
    <div>
      <h1>Shopping Cart Summary</h1>
    </div>
  );
}

export default App;