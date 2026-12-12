"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "../context/cart";
import styles from "../layout.module.css";

export default function CheckoutPage() {
  const { items, total, clearCart, getProduct } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);

  const cartProducts = useMemo(() => {
    return items
      .map((item) => {
        const product = getProduct(item.productId);
        if (!product) return null;
        return {
          ...product,
          quantity: item.quantity,
          subtotal: product.price * item.quantity,
        };
      })
      .filter(
        (
          product
        ): product is {
          id: string;
          name: string;
          description: string;
          price: number;
          category: string;
          image: string;
          quantity: number;
          subtotal: number;
        } => Boolean(product)
      );
  }, [items, getProduct]);

  const handlePlaceOrder = async () => {
    setLoading(true);
    await clearCart();
    setLoading(false);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <main className={styles.main}>
        <header className={styles.hero}>
          <h1 className={styles.title}>Order placed 🎉</h1>
          <p className={styles.subtitle}>
            Your mock order has been placed. The cart has been cleared.
          </p>
        </header>
        <div className={styles.ctaRow}>
          <Link className={styles.button} href="/products">
            Continue shopping
          </Link>
          <Link className={styles.buttonOutline} href="/">
            Home
          </Link>
        </div>
      </main>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <main className={styles.main}>
        <header className={styles.hero}>
          <h1 className={styles.title}>Your cart is empty</h1>
          <p className={styles.subtitle}>
            Add items to your cart before checking out.
          </p>
        </header>
        <div className={styles.ctaRow}>
          <Link className={styles.button} href="/products">
            Browse products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Checkout</h1>
        <p className={styles.subtitle}>
          This is a mock checkout UI. Place your order to clear the cart.
        </p>
      </header>

      <section className={styles.grid}>
        {cartProducts.map((product) => (
          <article key={product.id} className={styles.card}>
            <div>
              <h2>{product.name}</h2>
              <p className={styles.cardDescription}>{product.description}</p>
              <div className={styles.cartRow}>
                <span className={styles.price}>
                  Qty: {product.quantity} • ${product.subtotal.toFixed(2)}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className={styles.ctaRow}>
        <span className={styles.price}>
          Total: <strong>${total.toFixed(2)}</strong>
        </span>
        <button
          type="button"
          className={styles.button}
          onClick={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? "Placing order…" : "Place order"}
        </button>
        <Link className={styles.buttonOutline} href="/cart">
          Back to cart
        </Link>
      </div>
    </main>
  );
}
