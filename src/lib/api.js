export async function getProducts() {
  const res = await fetch("http://localhost:5000/mursalin", {
    cache: "no-store",
  });
  //   console.log(res);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}
