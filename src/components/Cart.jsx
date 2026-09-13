import CartItem from "./CartItem";

function Cart({
  cartItems,
  filteredItems,
  updateQuantity,
  deleteItem,
  deleteSelected,
  toggleSelect,
  toggleSelectAll,
  allSelected,
}) {
  // Actual cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="rounded-lg bg-white p-10 text-center">
        <h2 className="text-2xl font-bold">
          Your cart is empty
        </h2>

        <p className="mt-2 text-gray-500">
          Add some products to your cart to get started.
        </p>
      </div>
    );
    
  }

  return (
    <div className="rounded-lg bg-white p-6">

      {/* Cart Header */}

   
<div className="mb-4 flex items-center justify-between">

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) =>
              toggleSelectAll(e.target.checked)
            }
            className="h-5 w-5"
          />

          <span className="font-medium">
            Select All
          </span>
        </label>

        <button
          onClick={deleteSelected}
          className="font-medium text-red-500 hover:text-red-700"
        >
          Delete Selected
        </button>

      </div>



      {/* Search returned no products */}
      {filteredItems.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          No products found.
        </p>
      ) : (
        /* Display filtered products */
        filteredItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            updateQuantity={updateQuantity}
            deleteItem={deleteItem}
            toggleSelect={toggleSelect}
          />
        ))
      )}

    </div>
  );
}

export default Cart;