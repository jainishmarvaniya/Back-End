async function getProducts() {
  const res = await fetch("http://localhost:3000/lab26/postgre/api", {
    cache: "no-store",
  });
  return res.json();
}

export default async function Page() {
  const products = await getProducts();

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        PostgreSQL Users
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {products.map((p: any) => (
          <div
            key={p.id}
            style={{
              width: "250px",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              border: "1px solid #eee",
              backgroundColor: "#fff",
            }}
          >
            <h3>ID: {p.emp_id}</h3>
            <p>
              <strong>Name:</strong> {p.emp_name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}