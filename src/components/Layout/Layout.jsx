import React from "react";
import Header from "../Header/Header";
import classes from "./Layout.module.css";

function Layout({ children }) {
  return (
    <>
      <Header />
      <main className={classes.page}>{children}</main>
    </>
  );
}

export default Layout;
