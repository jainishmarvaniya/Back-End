import React from "react";
import { prisma } from "../db/prismaconnection";
import { employee } from "../generated/prisma/browser";
import Link from "next/link";
import DeleteButton from "../ui/DeleteButton";
import { deleteUser } from "../actions/deleteUser";
import styles from "./users.module.css";

async function UserPage() {
  const data = await prisma.employee.findMany();

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Users</h1>
        <Link href="/users/add" className={styles.addButton}>
          + Add User
        </Link>
      </header>

      <div className={styles.grid}>
        {data.map((u: employee) => (
          <article key={u.Emp_id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>{u.Emp_name || "(No name)"}</h2>
              <span className={styles.meta}>#{u.Emp_id}</span>
            </div>

            <p className={styles.meta}>Age: {u.Emp_age}</p>
            <p className={styles.meta}>Department: {u.Emp_dept}</p>

            <div className={styles.actions}>
              <Link href={`/users/edit/${u.Emp_id}`} className={styles.button}>
                Edit
              </Link>
              <DeleteButton
                deleteMethod={deleteUser}
                deleteId={u.Emp_id}
                className={`${styles.button} ${styles.buttonDanger}`}
              />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default UserPage;