"use client"; // needs the cart and login state (React Context), which only exist in the browser

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/Logo";

// Top navigation bar, shown on every page (added in app/layout.js).
// "sticky-top" keeps it visible while scrolling. On small screens the links
// collapse into a menu button (this needs Bootstrap JS, loaded by BootstrapClient).
export default function Navbar() {
  const { itemCount } = useCart(); // total number of items in the cart
  const { user, loading, logout } = useAuth(); // logged-in user (or null)
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/"); // back to the shop after logging out
  }

  return (
    <header className="sticky-top">
      {/* Thin announcement bar */}
      <div className="announcement">Free delivery on all orders &middot; Cash on Delivery available</div>

      {/* data-bs-theme="dark" makes Bootstrap use light text and a white menu icon */}
      <nav className="navbar navbar-expand-md site-nav py-3" data-bs-theme="dark">
        <div className="container">
          {/* Logo, links back to the home page */}
          <Link href="/" className="navbar-brand" aria-label="Plant Shop home">
            <Logo />
          </Link>

          {/* Menu button, only visible on small screens */}
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation links */}
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto align-items-md-center gap-md-2">
              <li className="nav-item">
                <Link href="/" className="nav-link">
                  Shop
                </Link>
              </li>

              {/* Logged in: show My Orders, the user's email and Logout.
                  Logged out: show Login and Register.
                  Nothing is shown while Firebase is still checking (avoids a flicker). */}
              {!loading && user && (
                <>
                  <li className="nav-item">
                    <Link href="/orders" className="nav-link">
                      My Orders
                    </Link>
                  </li>
                  <li className="nav-item">
                    <span className="navbar-text small text-muted mx-md-1">{user.email}</span>
                  </li>
                  <li className="nav-item">
                    <button className="btn btn-sm btn-outline-light" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </>
              )}
              {!loading && !user && (
                <>
                  <li className="nav-item">
                    <Link href="/login" className="nav-link">
                      Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link href="/register" className="nav-link">
                      Register
                    </Link>
                  </li>
                </>
              )}

              <li className="nav-item">
                {/* aria-label tells screen readers what the icon means */}
                <Link href="/cart" className="nav-link cart-link" aria-label={`Cart, ${itemCount} items`}>
                  {/* Shopping cart icon (inline SVG, coloured by CSS) */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="9" cy="20" r="1.4" />
                    <circle cx="18" cy="20" r="1.4" />
                    <path d="M2.5 3.5h2.6l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7.5H6.1" />
                  </svg>
                  {/* Number of items, only shown when the cart isn't empty */}
                  {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
                  {/* The word "Cart" is only shown in the phone menu (d-md-none) */}
                  <span className="d-md-none ms-2">Cart</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
