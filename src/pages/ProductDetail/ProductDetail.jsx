import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import Productcard from "../../components/Product/Productcard"; 
import Layout from "../../components/Layout/Layout";
import Loader from "../../components/Loader/Loader";
import Classes from "./ProductDetail.module.css";
import { productUrl } from "../../Api/endpoint";

function ProductDetail() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);

    axios
      .get(`${productUrl}/products/${productId}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [productId]);

  if (isLoading) {
    return (
      <Layout>
        <div className={Classes.loaderBox}>
          <Loader />
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <h2>Product not found</h2>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={Classes.detailContainer}>
        <Productcard product={product} flex={true} renderDesc={true} 
        renderAdd={true}/>
      </div>
    </Layout>
  );
}

export default ProductDetail;