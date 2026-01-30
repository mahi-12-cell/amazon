import React, { useState, useEffect } from "react";
import axios from "axios";

import Productcard from "./Productcard"; // <-- correct import
import classes from "./Product.module.css"; // <-- use lowercase "classes"

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // start as TRUE

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <section className={classes.products_container}>
      {products.map((singleProduct) => (
        <Productcard renderAdd={true} product={singleProduct} key={singleProduct.id} />
      ))}
    </section>
  );
}

export default Product;
