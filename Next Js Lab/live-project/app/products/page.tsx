"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import AddToCartButton from "../components/AddToCartButton";
import styles from "../layout.module.css";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags?: string[];
  features?: string[];
};

export default function ProductsPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URL(window.location.href).searchParams;
    setSearch(params.get("search") ?? "");
    setCategory(params.get("category") ?? "");
  }, []);

  const appliedSearch = useMemo(() => search.trim(), [search]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    const params = new URLSearchParams();
    if (appliedSearch) params.set("search", appliedSearch);
    if (category) params.set("category", category);

    fetch(`/api/products?${params.toString()}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products ?? []);
        setCategories(data.categories ?? []);
      })
      .catch(() => {
        setProducts([]);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [appliedSearch, category]);

  const applyFilters = (nextSearch: string, nextCategory: string) => {
    const params = new URLSearchParams();
    if (nextSearch) params.set("search", nextSearch);
    if (nextCategory) params.set("category", nextCategory);
    router.replace(`/products?${params.toString()}`);
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    applyFilters(search.trim(), category);
  };

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Products</h1>
        <p className={styles.subtitle}>
          Browse our demo catalog, filter by category, or search to find the
          right product.
        </p>

        <form className={styles.filters} onSubmit={onSubmit}>
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Search products…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            className={styles.select}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button type="submit" className={styles.buttonOutline}>
            Filter
          </button>
        </form>
      </header>

      {loading ? (
        <p>Loading products…</p>
      ) : (
        <section className={styles.grid}>
          {products.length === 0 ? (
            <article className={styles.card}>
              <h2>No products found</h2>
              <p>Try a different search term or category.</p>
            </article>
          ) : (
            products.map((product) => (
              <article key={product.id} className={styles.card}>
                <div className={styles.cardImageWrapper}>
                  <Image
                    className={styles.cardImage}
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h2>{product.name}</h2>
                <p className={styles.cardDescription}>{product.description}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.price}>${product.price.toFixed(2)}</span>
                  <div className={styles.cardActions}>
                    <Link
                      className={styles.linkButton}
                      href={`/products/${product.id}`}
                    >
                      Details
                    </Link>
                    <AddToCartButton productId={product.id} small />
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      )}

      <div className={styles.ctaRow}>
        <Link className={styles.buttonOutline} href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
