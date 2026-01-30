
import React from "react";
import { categoryData } from "./Categoryfull";
import CategoryCard from "./CategoryCard";
import classes from "./Category.module.css";

function Category() {
  return (
    <section className={classes.category__container}>
      {categoryData.map((item) => (
        <CategoryCard key={item.id} data={item} />
      ))}
    </section> 
  );
}
export default Category;