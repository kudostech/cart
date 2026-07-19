import { useState } from "react";
import products from "./data/product";
import ProductList from "./components/ProductList";

function App() {
  const [cart, setCart] = useState(products)

  const updateQuantity =(id, amount) => {

    setCart(
    cart.map((product) => {
    if(product.id === id){
    return{

      ...product,
      quantity: product.quantity + amount
    }

    }


    })

    )
  }

  return (
    <div>
      <h1>Shopping Cart Summary</h1>
      <ProductList cart={cart}  />
    </div>
  );
}

export default App;