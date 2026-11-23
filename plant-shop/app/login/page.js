"use client"; // uses form state and Firebase Auth in the browser

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, getAuthErrorMessage } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

// Login page: email + password form.
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { user, login } = useAuth();
  const { itemCount } = useCart();
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser reloading the page
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      // Go to the cart if it has items (so they can check out), otherwise the shop
      router.push(itemCount > 0 ? "/cart" : "/");
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setSubmitting(false);
    }
  }

  // Already logged in: no need to show the form
  if (user && !submitting) {
    return (
      <div className="text-center py-5">
        <p>You are logged in as {user.email}.</p>
        <Link href="/" className="btn btn-success">Go to shop</Link>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3 mb-4 text-center">Login</h1>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  id="email"
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                  id="password"
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success w-100" disabled={submitting}>
                {submitting ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-center mt-3 mb-0">
              New customer? <Link href="/register" className="text-success">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
