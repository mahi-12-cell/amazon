const { setGlobalOptions } = require("firebase-functions/v2");
const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const stripe = require("stripe")(process.env.STRIPE_KEY);

// Apply global settings for all functions
setGlobalOptions({ maxInstances: 10 });

const app = express();

// middlewares
app.use(cors({ origin: true }));
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.status(200).json({ message: "success" });
});

// payments route
app.post("/payments/create", async (req, res) => {
  try {
    const total = Number(req.query.total);

    if (total <= 0) {
      return res.status(403).json({
        message: "total must be greater than 0",
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: "usd",
    });

    res.status(201).json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    logger.error(error);
    res.status(500).json({ error: error.message });
  }
});

// export function
exports.api = onRequest(app);
