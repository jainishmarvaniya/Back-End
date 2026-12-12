import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "../../components/AddToCartButton";
import { getProductById, products } from "../../lib/products";
import styles from "../../layout.module.css";

type Props = {
  params: { id: string };
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <h1 className={styles.title}>{product.name}</h1>
        <p className={styles.subtitle}>{product.description}</p>
      </header>

      <section className={styles.grid}>
        <article className={styles.card}>
          <div className={styles.cardImageWrapper}>
            <Image
              className={styles.cardImage}
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className={styles.cardDescription}>
              Price: <strong>${product.price.toFixed(2)}</strong>
            </p>
            {product.features && (
              <ul className={styles.list}>
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
            <div className={styles.ctaRow}>
              <AddToCartButton productId={product.id} />
              <Link className={styles.buttonOutline} href="/products">
                Back to products
              </Link>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
