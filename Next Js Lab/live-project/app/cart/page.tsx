"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useCart } from "../context/cart";
import styles from "../layout.module.css";

export default function CartPage() {
  const { items, total, updateQuantity, removeFromCart, clearCart, getProduct } = useCart();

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
      .filter((product): product is {
        id: string;
        name: string;
        description: string;
        price: number;
        category: string;
        image: string;
        quantity: number;
        subtotal: number;
      } => Boolean(product));
  }, [items, getProduct]);

  if (cartProducts.length === 0) {
    return (
      <main className={styles.main}>
        <header className={styles.hero}>
          <h1 className={styles.title}>Your cart is empty</h1>
          <p className={styles.subtitle}>
            Add a few items from the product catalog and they will appear here.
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
        <h1 className={styles.title}>Your cart</h1>
        <p className={styles.subtitle}>
          Manage your items and update quantities before checkout.
        </p>
      </header>

      <section className={styles.grid}>
        {cartProducts.map((product) => (
          <article key={product.id} className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <Image
                className={styles.cardImage}
                src={product.image}
                alt={product.name}
                fill
                sizes="200px"
              />
            </div>
            <div>
              <h2>{product.name}</h2>
              <p className={styles.cardDescription}>{product.description}</p>
              <div className={styles.cartRow}>
                <label className={styles.cartLabel}>
                  Qty
                  <input
                    type="number"
                    min={0}
                    value={product.quantity}
                    onChange={(event) =>
                      void updateQuantity(product.id, Number(event.target.value))
                    }
                    className={styles.cartInput}
                  />
                </label>
                <span className={styles.price}>
                  Subtotal: ${product.subtotal.toFixed(2)}
                </span>
              </div>
              <div className={styles.ctaRow}>
                <button
                  type="button"
                  className={styles.buttonOutline}
                  onClick={() => void removeFromCart(product.id)}
                >
                  Remove
                </button>
                <Link className={styles.linkButton} href={`/products/${product.id}`}>
                  Details
                </Link>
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
          onClick={() => clearCart()}
        >
          Clear cart
        </button>
        <Link className={styles.buttonOutline} href="/products">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
