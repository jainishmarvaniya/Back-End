import React from "react";
import Image from "next/image";

async function users() {
  const res = await fetch(
    "https://687e1d6bc07d1a878c315a6c.mockapi.io/student",
    { cache: "no-store" }
  );
  return res.json();
}

export default async function UsersPage() {
  const userData = await users();

  return (
    <>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        All Students List
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {userData.map((stu: any) => (
          <div
            key={stu.id}
            className="card"
            style={{ width: "18rem", padding: "10px" }}
          >
            <Image
              src={stu.StudentImage || "/student.png"} 
              alt="student"
              width={250}
              height={200}
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />

            <div className="card-body">
              <h5 className="card-title">
                <b>Name:</b> {stu.StudentName}
              </h5>
              <p className="card-text">
                <b>Phone:</b> {stu.PhoneNumber}
              </p>
              <p className="card-text">
                <b>City:</b> {stu.City}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}