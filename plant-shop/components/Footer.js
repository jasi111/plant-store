import Link from "next/link";
import Logo from "@/components/Logo";

// Site footer, shown at the bottom of every page (added in app/layout.js).
export default function Footer() {
  return (
    <footer className="site-footer mt-5">
      <div className="container py-5">
        <div className="row g-4">
          {/* Shop name and short description */}
          <div className="col-md-6">
            <div className="footer-brand mb-3">
              <Logo />
            </div>
            <p className="mb-0 col-lg-9">
              Healthy plants from our local nursery, plus the tools, pots and soil to help them thrive.
            </p>
          </div>

          {/* Link columns */}
          <div className="col-6 col-md-3">
            <h5 className="fs-6 mb-3">Shop</h5>
            <ul className="list-unstyled mb-0">
              <li><Link href="/">All products</Link></li>
              <li><Link href="/cart">Cart</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-3">
            <h5 className="fs-6 mb-3">Account</h5>
            <ul className="list-unstyled mb-0">
              <li><Link href="/login">Login</Link></li>
              <li><Link href="/register">Register</Link></li>
              <li><Link href="/orders">My Orders</Link></li>
            </ul>
          </div>
        </div>

        <hr className="my-4" />
        <p className="small mb-0">&copy; 2026 Plant Shop. All rights reserved.</p>
      </div>
    </footer>
  );
}
