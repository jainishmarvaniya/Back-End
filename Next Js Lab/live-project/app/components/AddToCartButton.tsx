"use client";

import { useState } from "react";
import { useCart } from "../context/cart";
import styles from "../layout.module.css";

export default function AddToCartButton({
  productId,
  initialQuantity = 1,
  small = false,
}: {
  productId: string;
  initialQuantity?: number;
  small?: boolean;
}) {
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    setLoading(true);
    try {
      await addToCart(productId, initialQuantity);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${small ? styles.smallButton : ""}`}
      onClick={handleAdd}
      disabled={loading}
    >
      {loading ? "Adding…" : "Add to cart"}
    </button>
  );
}
