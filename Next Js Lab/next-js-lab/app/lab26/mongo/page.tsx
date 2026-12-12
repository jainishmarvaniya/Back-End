async function getProducts() {
  const res = await fetch("http://localhost:3000/lab26/mongo/api", {
    cache: "no-store",
  });
  return res.json();
}

export default async function Page() {
  const products = await getProducts();

  return (
    <>
      <h2>MongoDB Products</h2>

      <ul>
        {products.map((p: any) => (
          <li key={p._id}>Product Name: {p.pname}</li>
        ))}
      </ul>
    </>
  );
}