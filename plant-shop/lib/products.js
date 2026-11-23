// Helper functions for reading products from Firestore.
// Keeping database code here means the pages stay short and simple.
import { collection, getDocs, doc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";

// Get all products, sorted A-Z by name.
export async function getProducts() {
  const q = query(collection(db, "products"), orderBy("name"));
  const snapshot = await getDocs(q);

  // Turn each Firestore document into a plain object and include its ID
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Get one product by its document ID. Returns null if it doesn't exist.
export async function getProduct(id) {
  const snapshot = await getDoc(doc(db, "products", id));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

// Format a number as Indian Rupees, e.g. 899 -> "₹899"
export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
