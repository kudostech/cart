
import { useState } from "react";

function Summary({ selectedItems, toggleSelectAll, allSelected, t }) {
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [error, setError] = useState("");

  const applyPromoCode = () => {
    if (promoCode === "SAVE10") {
      setDiscount(10)
      setError("")
      setPromoCode("")
    }

    else if (promoCode === "WELCOME20") {
      setDiscount(20)
      setError("")
      setPromoCode("")

    }

    else {
      setDiscount(0)
      setError("Invalid Promo Code")
    }
  }


  const totalItems = selectedItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const subtotal = selectedItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
  const discountAmount = subtotal * (discount / 100);

  const shipping = subtotal > 0 ? 15 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax - discountAmount;

  return (
    <div className="bg-white rounded-lg p-6 shadow">

      <h2 className="text-xl font-bold mb-6">
      {  t?.orderSummary}
      </h2>

      <div className="space-y-3">
        <p className="flex justify-between">
          <span>Total Items:</span>
          <span>{t?.totalItems}</span>
        </p>
        <p className="flex justify-between">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </p>
        <p className="flex justify-between">
          <span>Shipping:</span>
          <span>${shipping.toFixed(2)}</span>
        </p>
        <p className="flex justify-between">
          <span>Tax:</span>
          <span>${tax.toFixed(2)}</span>
        </p>
        <p className="flex justify-between">
          <span>Discount</span>

          <span>
            -${discountAmount.toFixed(2)}
          </span>
        </p>
        <p className="flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </p>
      </div>


      <div className="mb-6 my-6 ">
        <label className="block mb-2 font-semibold">
          Promo Code
        </label>

        <input
          type="text"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
          placeholder="Enter promo code"
          className="w-full rounded-lg border p-3"
        />

        <button
          onClick={applyPromoCode}
          className="mt-3 w-full rounded-lg bg-black py-3 text-white"
        >
          Apply
        </button>

        <button
          className="mt-3 w-1/2 mx-20 rounded-lg bg-blue-700 py-3 text-white"
        >
          Checkout
        </button>
        {discount > 0 && (
          <p className="mt-2 text-green-600">
            {discount}% discount applied!
          </p>
        )}

        {
          error && (
            <p className="mt-2 text-red-500 ">
              {error}
            </p>
          )
        }
      </div>
    </div>
  );
}

export default Summary;