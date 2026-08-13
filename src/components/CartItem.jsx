
function CartItem({
  item,
  updateQuantity,
  deleteItem,
  toggleSelect,
}) {
  return (
    <div className="flex items-center gap-5 border-b border-gray-200 py-6">

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={item.selected}
        onChange={() => toggleSelect(item.id)}
        className="h-5 w-5"
      />

      {/* Product Image */}
      <div className="h-32 w-32 shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Product Information */}
      <div className="flex-1">
        <h3 className="font-semibold">
          {item.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {item.category}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Color: {item.color}
        </p>

        <p className="text-sm text-gray-500">
          Size: {item.size}
        </p>
      </div>

      {/* Price */}
      <div className="font-semibold">
        ${item.price.toFixed(2)}
      </div>

      {/* Quantity */}
      <div className="flex items-center rounded-lg border">
        <button
          onClick={() => updateQuantity(item.id, -1)}
          className="px-3 py-2"
        >
          -
        </button>

        <span className="px-3">
          {item.quantity}
        </span>

        <button
          onClick={() => updateQuantity(item.id, 1)}
          className="px-3 py-2"
        >
          +
        </button>
      </div>

      {/* Delete */}
      <button
        onClick={() => deleteItem(item.id)}
        className="px-2 text-gray-500 hover:text-red-500"
      >
        🗑
      </button>

    </div>
  );
}

export default CartItem;