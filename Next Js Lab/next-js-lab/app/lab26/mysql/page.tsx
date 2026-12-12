async function getUsers() {
  const res = await fetch("http://localhost:3000/lab26/mysql/api", {
    cache: "no-store",
  });
  return res.json();
}

export default async function Page() {
  const users = await getUsers();

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        MySQL Users
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {users.map((e: any) => (
          <div
            key={e.Emp_id}
            style={{
              width: "250px",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              border: "1px solid #eee",
              backgroundColor: "#fff",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>
              Employee ID: {e.Emp_id}
            </h3>

            <p style={{ fontSize: "16px" }}>
              <strong>Name:</strong> {e.Emp_name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}