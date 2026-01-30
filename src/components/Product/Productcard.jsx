import React, { useContext } from "react";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
import classes from "./Product.module.css";
import { Link } from "react-router-dom";
import { Type } from "../../Utility/action.type";
import { DataContext } from "../DataProvider/DataProvider";

function Productcard({ product, flex ,renderAdd}) {
  const { image, title, id, rating, price, description } = product;
  const [, dispatch] = useContext(DataContext);

  const addToCart = () => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item: {
        id,
        image,
        title,
        price,
        rating,
        description,
      },
    });
  };

  return (
    <div
      className={`${classes.card_container} ${
        flex ? classes.product_flexed : ""
      }`}
    >
      <Link to={`/product/${id}`}>
        <img src={image} alt={title} className={classes.img_container} />
      </Link>

      <div className={classes.infoBox}>
        <h3>{title}</h3>

        {flex && <p className={classes.description}>{description}</p>}

        <div className={classes.rating}>
          <Rating value={Number(rating?.rate) || 0} precision={0.1} readOnly />
          <small>({rating?.count || 0})</small>
        </div>

        <CurrencyFormat amount={price} />
        {renderAdd &&

        <button className={classes.button} onClick={addToCart}>
          Add to cart
        </button>
        }
      </div>
    </div>
  );
}

export default Productcard;
