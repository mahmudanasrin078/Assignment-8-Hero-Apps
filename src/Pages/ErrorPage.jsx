import React from "react";
import { useRouteError } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ErrorPage = () => {
   const error = useRouteError();
  return (
    <>
    <Navbar/>
    <div>{error.message}</div>;
    <Footer/>
    </>
  )
};

export default ErrorPage;
