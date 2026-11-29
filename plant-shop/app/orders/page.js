"use client"; // needs the logged-in user and loads data in the browser

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getUserOrders } from "@/lib/orders";
import { formatPrice } from "@/lib/products";

// My Orders page: lists the logged-in user's past orders, newest first.
export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the orders once we know who is logged in
  useEffect(() => {
    if (!user) return;
    getUserOrders(user.uid)
      .then(setOrders)
      .catch(() => setError("Could not load your orders. Please try again later."))
      .finally(() => setLoading(false));
  }, [user]);

  // Not logged in
  if (!authLoading && !user) {
    return (
      <div className="text-center py-5">
        <h1 className="h3 mb-3">Please log in to see your orders</h1>
        <Link href="/login" className="btn btn-success">Login</Link>
      </div>
    );
  }

  // Waiting for login check or orders
  if (authLoading || loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  }

  return (
    <>
      <h1 className="mb-4">My Orders</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && orders.length === 0 && (
        <div className="text-center py-4">
          <p className="text-muted">You haven&apos;t placed any orders yet.</p>
          <Link href="/" className="btn btn-success">Start shopping</Link>
        </div>
      )}

      {/* One card per order */}
      {orders.map((order) => (
        <div key={order.id} className="card shadow-sm mb-3">
          <div className="card-header d-flex flex-wrap justify-content-between gap-2">
            <span>
              {/* createdAt is a Firestore Timestamp; toDate() turns it into a JavaScript Date */}
              <strong>{order.createdAt?.toDate().toLocaleDateString("en-AE", { dateStyle: "medium" })}</strong>
              <span className="text-muted small ms-2">Order #{order.id}</span>
            </span>
            <span className="badge text-bg-warning align-self-center">{order.status}</span>
          </div>
          <div className="card-body">
            <ul className="list-unstyled mb-2">
              {order.items.map((item) => (
                <li key={item.productId} className="d-flex justify-content-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <hr className="my-2" />
            <div className="d-flex flex-wrap justify-content-between gap-2">
              <span className="text-muted small">
                Deliver to: {order.shipping.name}, {order.shipping.city} {order.shipping.pincode}
              </span>
              <strong>Total: {formatPrice(order.total)}</strong>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
