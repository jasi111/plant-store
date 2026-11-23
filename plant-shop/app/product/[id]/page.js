"use client"; // runs in the browser: uses state and loads data after the page opens

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getProduct, formatPrice } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import QuantitySelector from "@/components/QuantitySelector";

// Product detail page. The [id] folder name makes this a dynamic route:
// visiting /product/monstera gives us id = "monstera".
export default function ProductPage() {
  const { id } = useParams(); // read the id from the URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1); // quantity chosen by the customer
  const [added, setAdded] = useState(false); // shows the "Added to cart" message
  const { items, addToCart } = useCart();

  // Load this product from Firestore (runs again if the id changes)
  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" role="status"></div>
      </div>
    );
  }

  // No product with this id (e.g. a mistyped URL)
  if (!product) {
    return (
      <div className="text-center py-5">
        <h2>Product not found</h2>
        <Link href="/" className="btn btn-success mt-3">
          Back to shop
        </Link>
      </div>
    );
  }

  // How many are already in the cart, and how many more can be added
  const inCart = items.find((item) => item.id === product.id)?.quantity || 0;
  const available = product.stock - inCart;

  function handleAddToCart() {
    addToCart(product, quantity);
    setQuantity(1);
    setAdded(true);
  }

  return (
    <>
      <Link href="/" className="d-inline-block text-decoration-none small mb-4">
        &larr; Back to shop
      </Link>

      {/* Two columns on larger screens: image on the left, details on the right */}
      <div className="row g-4 g-lg-5 align-items-start">
        <div className="col-md-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} className="product-detail-img shadow-sm" />
        </div>

        <div className="col-md-6 pt-md-3">
          <span className="eyebrow mb-2">{product.category}</span>
          <h1 className="display-5 mb-3">{product.name}</h1>
          <p className="fs-3 price mb-4">{formatPrice(product.price)}</p>
          <p className="lead text-muted fs-6 mb-4">{product.description}</p>

          {/* Stock status */}
          {product.stock <= 0 ? (
            <p className="text-danger fw-semibold">Out of stock</p>
          ) : (
            <p className="text-success fw-semibold">In stock ({product.stock} available)</p>
          )}

          {/* Add to cart: only shown if more can be added */}
          {available > 0 && (
            <div className="d-flex gap-2 align-items-center mb-3">
              <QuantitySelector value={quantity} onChange={setQuantity} max={available} />
              <button className="btn btn-success" onClick={handleAddToCart}>
                Add to cart
              </button>
            </div>
          )}

          {/* Disabled button explains why the customer can't add more */}
          {product.stock > 0 && available <= 0 && (
            <button className="btn btn-secondary mb-3" disabled>
              All available stock is in your cart
            </button>
          )}
          {product.stock <= 0 && (
            <button className="btn btn-secondary mb-3" disabled>
              Out of stock
            </button>
          )}

          {/* Confirmation message after adding */}
          {added && (
            <div className="alert alert-success py-2">
              Added to cart. <Link href="/cart" className="alert-link">View cart</Link>
            </div>
          )}

          {inCart > 0 && <p className="text-muted small">You have {inCart} in your cart.</p>}

          {/* Delivery and payment information */}
          <ul className="info-list">
            <li>&#10003; Free delivery on all orders</li>
            <li>&#10003; Cash on Delivery</li>
            <li>&#10003; Track your purchases in My Orders</li>
          </ul>
        </div>
      </div>
    </>
  );
}
