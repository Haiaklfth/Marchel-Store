import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

let catalogRequest;

function normalizeProduct(product) {
  return {
    ...product,
    price: Number(product.price),
    oldPrice: product.oldPrice == null ? null : Number(product.oldPrice),
    discount: Number(product.discount ?? 0),
    rating: Number(product.rating ?? 0),
    reviews: Number(product.reviews ?? 0),
    stock: Number(product.stock ?? 0),
  };
}

export function useCatalogProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        catalogRequest ??= getProducts()
          .then((result) => result.map(normalizeProduct))
          .finally(() => {
            catalogRequest = undefined;
          });
        const result = await catalogRequest;

        if (!active) return;

        setProducts(result);
      } catch (requestError) {
        console.error("Gagal mengambil katalog produk:", requestError);

        if (active) {
          setError(
            "Gagal memuat katalog produk. Pastikan backend Marchel Store berjalan.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  return { products, loading, error };
}
