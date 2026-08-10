

function CartItem({ item, updateQuantity, deleteItem,selectedItems, toggleSelect, toggleSelectAll, allSelected }) {
  return (
    <div className="bg-white rounded-lg p-6 mb-4">
      <h3 className="text-xl font-semibold ">{item.name}</h3>
      <p className="text-gray-600">${item.category}</p>
      <p className="text-gray-600">${item.color}</p>
      <p className="text-gray-600">${item.size}</p>
      <p className="text-gray-600">${item.price}</p>

      <div className="flex items-center gap-4 mt-4">
        <button onClick={() => updateQuantity(item.id, -1)}>-</button>
        <span>{item.quantity}</span>

        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
      </div>
      <button
        onClick={() => deleteItem(item.id)}
        className="mt-4 rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
      >
        Delete
      </button>

      <input
  type="checkbox"
  checked={item.selected}
  onChange={() => toggleSelect(item.id)}
/>
    </div>
  );
}

export default CartItem;