"use client"; // uses form state and Firebase Auth in the browser

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth, getAuthErrorMessage } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

// Register page: create a new account with email + password.
export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { user, register } = useAuth();
  const { itemCount } = useCart();
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser reloading the page
    setError("");

    // Check the passwords match before contacting Firebase
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      // Firebase creates the account and logs the user in automatically
      await register(email, password);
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
            <h1 className="h3 mb-4 text-center">Create an account</h1>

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
                  minLength={6}
                  required
                />
                <div className="form-text">At least 6 characters.</div>
              </div>
              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label">Confirm password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success w-100" disabled={submitting}>
                {submitting ? "Creating account..." : "Register"}
              </button>
            </form>

            <p className="text-center mt-3 mb-0">
              Already have an account? <Link href="/login" className="text-success">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
