"use client"; // uses the cart, the logged-in user and form state

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { placeOrder } from "@/lib/orders";
import { formatPrice } from "@/lib/products";

// Checkout page: delivery details form + order summary.
// Only logged-in users can place an order.
export default function CheckoutPage() {
  const { user, loading: authLoading } = useAuth();
  const { items, totalPrice, loaded: cartLoaded, clearCart } = useCart();

  // Delivery details, kept in one object
  const [shipping, setShipping] = useState({ name: "", phone: "", address: "", city: "", pincode: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState(null); // set after a successful order

  // Update one field of the shipping object when the user types
  function handleChange(e) {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const id = await placeOrder(user, items, shipping);
      setOrderId(id);
      clearCart(); // empty the cart after a successful order
    } catch (err) {
      // e.g. "Sorry, only 2 × Hibiscus left in stock."
      setError(err.message || "Could not place your order. Please try again.");
    }
    setSubmitting(false);
  }

  // 1) Order placed successfully
  if (orderId) {
    return (
      <div className="text-center py-5">
        <h1 className="text-success mb-3">Thank you for your order!</h1>
        <p>
          Your order ID is <strong>{orderId}</strong>.
        </p>
        <p className="text-muted">You will pay by Cash on Delivery.</p>
        <Link href="/orders" className="btn btn-success me-2">View my orders</Link>
        <Link href="/" className="btn btn-outline-success">Continue shopping</Link>
      </div>
    );
  }

  // 2) Still checking login / loading the cart
  if (authLoading || !cartLoaded) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  }

  // 3) Not logged in
  if (!user) {
    return (
      <div className="text-center py-5">
        <h1 className="h3 mb-3">Please log in to check out</h1>
        <p className="text-muted">Your cart will be kept while you log in.</p>
        <Link href="/login" className="btn btn-success me-2">Login</Link>
        <Link href="/register" className="btn btn-outline-success">Create an account</Link>
      </div>
    );
  }

  // 4) Empty cart
  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <h1 className="h3 mb-3">Your cart is empty</h1>
        <Link href="/" className="btn btn-success">Browse plants</Link>
      </div>
    );
  }

  // 5) The checkout form
  return (
    <>
      <h1 className="mb-4">Checkout</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        {/* Left: delivery details */}
        <div className="col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Delivery details</h5>
              <form id="checkoutForm" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Full name</label>
                  <input id="name" name="name" className="form-control" value={shipping.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">Phone number</label>
                  {/* pattern: exactly 10 digits (Indian mobile number) */}
                  <input id="phone" name="phone" type="tel" className="form-control" value={shipping.phone}
                    onChange={handleChange} pattern="[0-9]{10}" title="Enter a 10-digit phone number" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="address" className="form-label">Address</label>
                  <textarea id="address" name="address" className="form-control" rows="2" value={shipping.address} onChange={handleChange} required />
                </div>
                <div className="row">
                  <div className="col-sm-7 mb-3">
                    <label htmlFor="city" className="form-label">City</label>
                    <input id="city" name="city" className="form-control" value={shipping.city} onChange={handleChange} required />
                  </div>
                  <div className="col-sm-5 mb-3">
                    <label htmlFor="pincode" className="form-label">PIN code</label>
                    {/* pattern: exactly 6 digits (Indian PIN code) */}
                    <input id="pincode" name="pincode" className="form-control" value={shipping.pincode}
                      onChange={handleChange} pattern="[0-9]{6}" title="Enter a 6-digit PIN code" required />
                  </div>
                </div>
                <p className="text-muted small mb-0">Payment method: <strong>Cash on Delivery</strong></p>
              </form>
            </div>
          </div>
        </div>

        {/* Right: order summary */}
        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Order summary</h5>
              <ul className="list-group list-group-flush mb-3">
                {items.map((item) => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between px-0">
                    <span>{item.name} × {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="d-flex justify-content-between fs-5 fw-bold">
                <span>Total</span>
                <span className="text-success">{formatPrice(totalPrice)}</span>
              </div>
              {/* form="checkoutForm" links this button to the form on the left */}
              <button type="submit" form="checkoutForm" className="btn btn-success w-100 mt-3" disabled={submitting}>
                {submitting ? "Placing order..." : "Place order"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
