import classes from "./Header.module.css";

import { SlLocationPin } from "react-icons/sl";
import { BsSearch } from "react-icons/bs";
import { BiCart } from "react-icons/bi";

import { Link } from "react-router-dom";
import LowerHeader from "./LowerHeader";
import { DataContext } from "../DataProvider/DataProvider";
import { useContext } from "react";
import {auth } from "../../Utility/firebase"; 

const Header = () => {
  const [{ user, basket }] = useContext(DataContext);

  const totalitem = basket?.reduce((amount, item) => {
    return item.amount + amount;
  }, 0);

  return (
    <>
      <header className={classes.header}>
        {/* LOGO */}
        <Link className={classes.logoContainer} to="/">
          <img
            src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
            alt="Amazon Logo"
          />
        </Link>

        {/* LOCATION */}
        <div className={classes.location}>
          <SlLocationPin className={classes.locationIcon} />
          <div>
            <p>Hello</p>
            <span>Select your address</span>
          </div>
        </div>

        {/* SEARCH */}
        <div className={classes.search}>
          <select>
            <option value="">All</option>
          </select>

          <input type="text" placeholder="Search Amazon" />

          <button className={classes.searchBtn}>
            <BsSearch size={20} />
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className={classes.right}>
          {/* LANGUAGE */}
          <div className={classes.language}>
            <img src="https://flagcdn.com/w20/us.png" alt="US Flag" />
            <select>
              <option value="">EN</option>
            </select>
          </div>

          {/* ACCOUNT */}
          <Link className={classes.account} to="/auth">
            <div>
              {user ? (
                <>
                  <p>Hello {user?.email?.split("@")[0]}</p>
                  <span onClick={() => auth.signOut()}>Sign Out</span>
                </>
              ) : (
                <>
                  <p>Hello, Sign in</p>
                  <span>Account & Lists</span>
                </>
              )}
            </div>
          </Link>

          {/* ORDERS */}
          <Link className={classes.orders} to="/orders">
            <p>Returns</p>
            <span>& Orders</span>
          </Link>

          {/* CART */}
          <Link className={classes.cart} to="/cart">
            <BiCart size={35} />
            <span className={classes.cartCount}>{totalitem}</span>
          </Link>
        </div>
      </header>

      {/* LOWER HEADER */}
      <LowerHeader />
    </>
  );
};

export default Header;
