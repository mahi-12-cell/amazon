import React, { useContext, useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import Prodactcard from "../../components/Product/Productcard";
import { DataContext } from "../../components/DataProvider/DataProvider";

import classes from "./Orders.module.css"; // <-- your styles

import { db } from "../../Utility/firebase";
import {
  collection,
  doc,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

function Orders() {
  const [{ user }] = useContext(DataContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    const ordersRef = collection(db, "users", user.uid, "orders");
    const q = query(ordersRef, orderBy("created", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          data: doc.data(),
        }))
      );
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.orders__container}>
          <h2>Your Orders</h2>

          {orders.length === 0 && (
            <div style={{ padding: "20px" }}>No orders found</div>
          )}

          <div>
            {orders.map((eachorder) => (
              <div key={eachorder.id}>
                <hr />
                <p>Order ID: {eachorder.id}</p>

                {eachorder.data.basket?.map((item) => (
                  <Prodactcard key={item.id} flex={true} product={item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Orders;
