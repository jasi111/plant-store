"use client"; // uses the cart (React Context), which lives in the browser

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import QuantitySelector from "@/components/QuantitySelector";

// Cart page: lists the items in the cart, lets the customer change
// quantities or remove items, and shows the total price.
export default function CartPage() {
  const { items, itemCount, totalPrice, loaded, updateQuantity, removeFromCart } = useCart();

  // Wait until the saved cart has been read from localStorage
  if (!loaded) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  }

  // Empty cart message
  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <h1 className="mb-3">Your cart is empty</h1>
        <p className="text-muted">Have a look at our plants and add something you like.</p>
        <Link href="/" className="btn btn-success">
          Browse plants
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="mb-4">Your Cart</h1>

      <div className="row g-4">
        {/* Left: list of cart items */}
        <div className="col-lg-8">
          <ul className="list-group">
            {items.map((item) => (
              <li key={item.id} className="list-group-item py-3">
                <div className="d-flex flex-wrap align-items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="rounded cart-img" />

                  {/* Name and unit price */}
                  <div className="flex-grow-1">
                    <Link href={`/product/${item.id}`} className="fw-semibold text-decoration-none text-dark">
                      {item.name}
                    </Link>
                    <div className="text-muted small">{formatPrice(item.price)} each</div>
                  </div>

                  {/* Quantity buttons (can't go above the stock) */}
                  <QuantitySelector
                    value={item.quantity}
                    onChange={(qty) => updateQuantity(item.id, qty)}
                    max={item.stock}
                  />

                  {/* Line total = price × quantity */}
                  <div className="fw-bold text-end cart-line-total">
                    {formatPrice(item.price * item.quantity)}
                  </div>

                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <Link href="/" className="btn btn-link text-success px-0 mt-3">
            &larr; Continue shopping
          </Link>
        </div>

        {/* Right: order summary */}
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Order Summary</h5>
              <div className="d-flex justify-content-between">
                <span>Items</span>
                <span>{itemCount}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fs-5 fw-bold">
                <span>Total</span>
                <span className="text-success">{formatPrice(totalPrice)}</span>
              </div>
              {/* Go to checkout (it asks the user to log in if needed) */}
              <Link href="/checkout" className="btn btn-success w-100 mt-3">
                Proceed to checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
