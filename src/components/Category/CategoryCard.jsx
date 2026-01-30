
import React from "react";
import { Link } from "react-router-dom";
import classes from "./Category.module.css";

function CategoryCard({ data }) {
  return (
    <div className={classes.category}>
      <Link to={`/category/${data.title.toLowerCase()}`}>
        <h2>{data.title}</h2>

        <img
          src={data.imgLink}
          alt={data.title}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/350x250";
          }}
        />

        <p>Shop now</p>
      </Link>
    </div>
  );
}

export default CategoryCard;