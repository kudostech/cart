import ProductCard from "./ProductCard";


function ProductList({ cart }) {
  return (
    <div>
      {cart.map((product) => (
       <ProductCard 
       key={product.id}
       product={product}
       />
      ))}
    </div>
  );
}

export default ProductList;
