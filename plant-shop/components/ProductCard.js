import Link from "next/link";
import { formatPrice } from "@/lib/products";

// One product "card" in the home page grid.
// Receives a product object as a prop and shows its image, category, name and price.
// The whole card is clickable (Bootstrap's "stretched-link" on the name).
export default function ProductCard({ product }) {
  const outOfStock = product.stock <= 0;

  return (
    <div className="product-card">
      <div className="product-card-img">
        {/* Plain <img> is used because the images come from an external website */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} loading="lazy" />
        {outOfStock && <span className="stock-badge">Out of stock</span>}
      </div>

      <div className="p-3 pb-4">
        <span className="eyebrow mb-1">{product.category}</span>
        <h3 className="card-title mb-1">
          <Link href={`/product/${product.id}`} className="stretched-link text-reset text-decoration-none">
            {product.name}
          </Link>
        </h3>
        <div className="price">{formatPrice(product.price)}</div>
      </div>
    </div>
  );
}
