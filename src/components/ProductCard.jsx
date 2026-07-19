

function ProductCard({ product }) {
  return (
    <div>

      <h2>{product.name}</h2>

      <p>
        Price: ${product.price}
      </p>

      <p>
        Quantity: {product.quantity}
      </p>
      <p>
        subtotal: ${product.price * product.quantity}
      </p>

    </div>
  );
}

export default ProductCard;