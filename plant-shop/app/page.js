"use client"; // runs in the browser: uses state (useState) and loads data after the page opens

import { useEffect, useState } from "react";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

// Short selling points shown under the hero banner
const features = [
  { title: "Nursery grown", text: "Every plant is raised and checked by our local nursery team." },
  { title: "Free delivery", text: "No delivery charges, whatever the size of your order." },
  { title: "Cash on Delivery", text: "Pay when your order arrives at your door." },
];

// Home page: hero banner, selling points, then all products with a category filter.
export default function HomePage() {
  const [products, setProducts] = useState([]); // all products from Firestore
  const [category, setCategory] = useState("All"); // currently selected filter
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the products once, when the page first opens
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError("Could not load products. Please try again later."))
      .finally(() => setLoading(false));
  }, []);

  // Build the list of category buttons from the products themselves,
  // so a new category in Firestore appears automatically.
  // (new Set removes duplicates)
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Only show products that match the selected category
  const visibleProducts =
    category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <>
      {/* ---------- Hero banner (full screen width) ---------- */}
      <section className="hero mb-5">
        {/* The inner container keeps the text lined up with the rest of the page */}
        <div className="container">
          <div className="hero-content">
            <span className="eyebrow mb-3">Plants &amp; Garden Supplies</span>
            <h1 className="mb-3">Bring nature home.</h1>
            <p className="lead mb-4 opacity-75">
              Healthy plants from our local nursery, plus the tools, pots and soil to care for them.
            </p>
            {/* #collection jumps down to the product grid */}
            <a href="#collection" className="btn btn-light btn-lg">
              Shop the collection
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Selling points ---------- */}
      <section className="row g-4 mb-5">
        {features.map((f) => (
          <div className="col-md-4" key={f.title}>
            <div className="feature">
              <h2 className="h5 mb-1">{f.title}</h2>
              <p className="text-muted mb-0 small">{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ---------- Product collection ---------- */}
      <section id="collection" className="pt-3">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <span className="eyebrow">Our collection</span>
            <h2 className="display-6 mb-0">Shop by category</h2>
          </div>

          {/* Category filter buttons; the selected one is filled in green */}
          {!loading && !error && (
            <div className="d-flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  className={`btn btn-sm ${c === category ? "btn-success" : "btn-outline-success"}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading spinner while waiting for Firestore */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {/* Product grid: 2 columns on phones, 3 on tablets, 4 on desktops */}
        {!loading && !error && (
          <div className="row row-cols-2 row-cols-md-3 row-cols-xl-4 g-3 g-md-4">
            {visibleProducts.map((product) => (
              <div className="col" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
