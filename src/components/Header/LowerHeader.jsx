import React from "react";
import classes from "./LowerHeader.module.css";
import { AiOutlineMenu } from "react-icons/ai";

const LowerHeader = () => {
  return (
    <div className={classes.lower__container}>
      <ul className={classes.lowerList}>
        <li className={classes.menuAll}>
          <AiOutlineMenu /> <span>All</span>
        </li>
        <li>Today's Deals</li>
        <li>Customer Service</li>
        <li>Registry</li>
        <li>Gift Cards</li>
        <li>Sell</li>
      </ul>
    </div>
  );
};

export default LowerHeader;
