import React from "react";

import { createRoot } from "react-dom/client";

import { CartProvider } from "./context/CartContext.jsx";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);
