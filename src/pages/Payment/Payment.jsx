
import React, { useContext, useState } from "react";
import classes from "./Payment.module.css";
import Layout from "../../components/Layout/Layout";
import { DataContext } from "../../components/DataProvider/DataProvider";
import Productcard from "../../components/Product/Productcard";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import CurrencyFormat from "../../components/CurrencyFormat/CurrencyFormat";
import axiosInstance from "../../Api/axios"; 
import { ClipLoader } from "react-spinners";
import { db } from "../../Utility/firebase";
import { collection, doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Payment() {
  const [{ user, basket }, dispatch] = useContext(DataContext);

  const totalItems = basket?.reduce((amount, item) => item.amount + amount, 0);
  const total = basket?.reduce(
    (amount, item) => item.price * item.amount + amount,
    0
  );

  const [cardError, setCardError] = useState(null);
  const [processing, setProcessing] = useState(false);

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCardError(e?.error?.message || null);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setCardError(null);

    try {
      // 1️ Get client secret from backend
      // const response = await axiosInstance.post(
      //   `/payments/create?total=${total * 100}`
      // );
      const totalInCents = Math.round(total * 100);
      const response = await axiosInstance.post(
        `/payments/create?total=${totalInCents}`,
      );

      const clientSecret = response.data.clientSecret;

      if (!clientSecret)
        throw new Error("Unable to get client secret from server");

      // 2️ Confirm card payment
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        }
      );

      if (error) {
        throw error; 
      }

      // 3️⃣ Save order in Firestore
      const orderRef = doc(
        collection(db, "users", user.uid, "orders"),
        paymentIntent.id
      );

      await setDoc(orderRef, {
        basket: basket,
        amount: paymentIntent.amount,
        created: paymentIntent.created,
      });

      // 3️⃣ Empty the basket
      dispatch({ type: "EMPTY_BASKET" });
      
      setProcessing(false);

      // 4️⃣ Navigate to orders page
      navigate("/orders", {
        state: { msg: "You have placed a new order" },
      });
    } catch (err) {
      console.error("Payment Error:", err);
      setCardError(err?.message || "Payment failed. Please try again.");
      setProcessing(false);
    }
  };

  return (
    <Layout>
      <div className={classes.payment__header}>
        Checkout ({totalItems}) items
      </div>

      <section className={classes.payment}>
        <div className={classes.flex}>
          <h3>Delivery Address</h3>
          <div>
            <div>{user?.email}</div>
            <div>123 React Lane</div>
            <div>Dallas, TX</div>
          </div>
        </div>

        <hr />

        <div className={classes.flex}>
          <h3>Review items and delivery</h3>
          <div>
            {basket?.map((item) => (
              <Productcard key={item.id} product={item} flex={true} />
            ))}
          </div>
        </div>

        <hr />

        <div className={classes.flex}>
          <h3>Payment Method</h3>
          <div className={classes.payment__card__container}>
            <div className={classes.payment__details}>
              <form onSubmit={handlePayment}>
                {cardError && (
                  <small style={{ color: "red" }}>{cardError}</small>
                )}

                <CardElement onChange={handleChange} />

                <div className={classes.payment__price}>
                  <div>
                    <span style={{ display: "flex", gap: "10px" }}>
                      <p>Total order</p>
                      <CurrencyFormat amount={total} />
                    </span>
                  </div>

                  <button type="submit" disabled={processing || !stripe}>
                    {processing ? <ClipLoader size={20} /> : "Pay Now"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Payment;