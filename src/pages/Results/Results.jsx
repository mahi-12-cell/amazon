import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/Layout/Layout";
import classes from "./Results.module.css";
import { useParams } from "react-router-dom";
import ProductCard from "../../components/Product/Productcard";

function Results() {
  const [results, setResults] = useState([]);
  const { categoryName } = useParams();

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/category/${categoryName}`)
      .then((res) => {
        setResults(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [categoryName]);

  return (
    <Layout>
      <section>
        <h1 style={{ padding: "30px" }}>Results</h1>
        <p style={{ padding: "30px" }}>Category: {categoryName}</p>
        <hr />

        <div className={classes.products_container}>
          {results?.map((product) => (
            <ProductCard key={product.id} product={product}
            renderAdd={true} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default Results;
