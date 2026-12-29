import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ToastProvider } from "./contexts/ToastContext.jsx";
import { getProducts } from "./services/productService";
import { AuthProvider } from "./contexts/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ToastProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ToastProvider>
  </React.StrictMode>,
);

getProducts()
  .then((products) => {
    console.log("Produk dari backend:", products);
  })
  .catch((error) => {
    console.error("Tes koneksi API gagal:", error);
  });
