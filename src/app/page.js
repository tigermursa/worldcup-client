import MainLayout from "@/Layout/MainLayout";
import { getProducts } from "@/lib/api";
import React from "react";

const page = async () => {
  const products = await getProducts();
  console.log(products);
  return (
    <div>
      <MainLayout />
    </div>
  );
};

export default page;
