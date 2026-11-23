"use client"; // login state lives in the browser

import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

// Shares the logged-in user with every component (navbar, checkout, orders...)
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // Firebase user object, or null if logged out
  const [loading, setLoading] = useState(true); // true until Firebase tells us who is logged in

  // Firebase remembers the login between visits. onAuthStateChanged runs once on
  // start-up and again every time the user logs in or out.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe; // stop listening if the component is removed
  }, []);

  // These wrap the Firebase functions so pages don't need to import Firebase directly
  const register = (email, password) => createUserWithEmailAndPassword(auth, email, password);
  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook: components call useAuth() to get the user and login functions
export function useAuth() {
  return useContext(AuthContext);
}

// Turn Firebase error codes into friendly messages for the login/register forms
export function getAuthErrorMessage(error) {
  switch (error.code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try logging in.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/operation-not-allowed":
      return "Email/password login is not enabled in Firebase.";
    default:
      return "Something went wrong. Please try again.";
  }
}
