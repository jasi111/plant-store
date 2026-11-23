// Helper functions for creating and reading orders in Firestore.
import {
  collection,
  doc,
  getDocs,
  query,
  where,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// Place an order.
// Uses a Firestore TRANSACTION: either everything succeeds (stock is reduced AND
// the order is saved) or nothing changes. This stops two customers buying the
// last plant at the same time. It also uses the price stored in Firestore,
// not the price saved in the browser's cart, so prices can't be tampered with.
// Returns the new order's ID.
export async function placeOrder(user, cartItems, shipping) {
  return runTransaction(db, async (transaction) => {
    // 1) Read the latest data for every product in the cart
    const productRefs = cartItems.map((item) => doc(db, "products", item.id));
    const snapshots = await Promise.all(productRefs.map((ref) => transaction.get(ref)));

    // 2) Check each product exists and has enough stock
    const orderItems = snapshots.map((snapshot, i) => {
      const quantity = cartItems[i].quantity;
      if (!snapshot.exists()) {
        throw new Error(`${cartItems[i].name} is no longer available.`);
      }
      const product = snapshot.data();
      if (product.stock < quantity) {
        throw new Error(`Sorry, only ${product.stock} × ${product.name} left in stock.`);
      }
      return { productId: snapshot.id, name: product.name, price: product.price, quantity };
    });

    // 3) Reduce the stock of each product
    snapshots.forEach((snapshot, i) => {
      transaction.update(productRefs[i], { stock: snapshot.data().stock - cartItems[i].quantity });
    });

    // 4) Save the order
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderRef = doc(collection(db, "orders")); // new document with a random ID
    transaction.set(orderRef, {
      userId: user.uid, // links the order to the logged-in user
      userEmail: user.email,
      items: orderItems,
      total,
      shipping, // name, phone, address, city, pincode
      paymentMethod: "Cash on Delivery",
      status: "Pending",
      createdAt: serverTimestamp(), // time set by Firebase's server
    });

    return orderRef.id;
  });
}

// Get all orders for one user, newest first.
export async function getUserOrders(userId) {
  const q = query(collection(db, "orders"), where("userId", "==", userId));
  const snapshot = await getDocs(q);
  const orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

  // Sort here (in JavaScript) instead of in the query, so Firestore doesn't
  // need an extra "composite index" to be set up.
  return orders.sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0));
}
