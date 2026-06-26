import { Condiment } from "next/font/google";
import React from "react";

const About = async () => {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });

  const products = await res.json();
  console.log(products);
  return <div>This is the About page.</div>;
};

export default About;
