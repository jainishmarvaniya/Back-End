"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "../context/cart";
import styles from "../layout.module.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/checkout", label: "Checkout" },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const [isOpen, setIsOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          Next Shop
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span aria-hidden="true" className={styles.menuIcon}>
            {isOpen ? "✕" : "☰"}
          </span>
        </button>

        <nav
          className={`${styles.nav} ${isOpen ? styles.navOpen : ""}`}
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const isCart = item.href === "/cart";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.link} ${isActive ? styles.active : ""}`}
              >
                {item.label}
                {isCart && count > 0 ? (
                  <span className={styles.cartBadge}>{count}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
