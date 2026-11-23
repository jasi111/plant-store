"use client"; // runs in the browser, because Bootstrap JS needs `document`

import { useEffect } from "react";

// Loads Bootstrap's JavaScript (navbar toggle, dropdowns, modals, etc.).
// useEffect only runs in the browser, after the page has loaded,
// so importing it here avoids "document is not defined" errors on the server.
export default function BootstrapClient() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null; // renders nothing on screen
}
