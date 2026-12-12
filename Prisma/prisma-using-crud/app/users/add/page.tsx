import { prisma } from "@/app/db/prismaconnection";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";
import React from "react";
import styles from "../userForm.module.css";

function AddUserPage() {
  async function submitForm(formData: FormData) {
    "use server";
    const data = {
      Emp_name: formData.get("Emp_name")?.toString() || "",
      Emp_age: Number(formData.get("Emp_age")) || 0,
      Emp_dept: formData.get("Emp_dept")?.toString() || "General",
    };
    await prisma.employee.create({ data });
    revalidatePath("/users");
    redirect("/users");
  }

  return (
    <main className={styles.formContainer}>
      <h1>Add user</h1>
      <form action={submitForm}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="Emp_name">
            Name
          </label>
          <input className={styles.input} id="Emp_name" name="Emp_name" />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="Emp_age">
            Age
          </label>
          <input
            className={styles.input}
            type="number"
            id="Emp_age"
            name="Emp_age"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="Emp_dept">
            Department
          </label>
          <input
            className={styles.input}
            id="Emp_dept"
            name="Emp_dept"
          />
        </div>

        <div className={styles.actions}>
          <Link href="/users" className={styles.cancelButton} style={{marginTop:'10px',backgroundColor:'red',color:'white'}}>
            Cancel
          </Link>
          <button type="submit" className={styles.submitButton}  style={{marginTop:'10px'}}>
            Save user
          </button>
        </div>
      </form>
    </main>
  );
}

export default AddUserPage;