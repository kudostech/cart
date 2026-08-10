import CartItem from "./CartItem";

function Cart({ cartItems, updateQuantity, deleteItem, deleteSelected, toggleSelect, toggleSelectAll, allSelected }) {

if(!cartItems || cartItems.length === 0) {
  return (
    <div className="bg-white rounded-lg p-6 shadow">
      <h2 className="text-xl font-bold mb-6">Your Cart is Empty</h2>
      <p className="text-gray-600">Looks like you haven't added any items to your cart yet.</p>
    </div>
  );
}

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <label className="flex items-center gap-2">

          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => toggleSelectAll(e.target.checked)
            }
          />
          <span>Select All</span>

        </label >

        <button onClick={deleteSelected}
          className=" rounded-md font-bold text-red-800 px-4 py-2 text-white"
        >
          DELETE ALL
        </button>


      </div >

      {cartItems.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          updateQuantity={updateQuantity}
          deleteItem={deleteItem}
          toggleSelect={toggleSelect}
        />
      ))}
    </div>
  );
}

export default Cart;