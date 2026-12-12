import Link from "next/link";
import { products } from "./lib/products";
import styles from "./layout.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Welcome to the store</h1>
        <p className={styles.subtitle}>
          Explore a small catalog of demo products and try the static cart (CRUD)
          powered by client-side state.
        </p>
        <div className={styles.ctaRow}>
          <Link className={styles.button} href="/products">
            Browse products
          </Link>
          <Link className={styles.buttonOutline} href="/cart">
            View cart
          </Link>
        </div>
      </header>

      <section className={styles.grid}>
        {products.slice(0, 4).map((product) => (
          <article key={product.id} className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <img
                className={styles.cardImage}
                src={product.image}
                alt={product.name}
                loading="lazy"
              />
            </div>
            <h2>{product.name}</h2>
            <p className={styles.cardDescription}>{product.description}</p>
            <div className={styles.cardFooter}>
              <span className={styles.price}>${product.price.toFixed(2)}</span>
              <Link className={styles.linkButton} href={`/products/${product.id}`}>
                View
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
