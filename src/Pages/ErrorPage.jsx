import React from "react";
import { useRouteError } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import errorImg from '../assets/error-404.png'

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <>
      <Navbar />
      <div>{error.message}</div>;
      <div>
        <img src={errorImg} alt="" />
        <div className="text-center ">
          <h1 className=" text-[20px] pt-3 lg:text-[48px] font-bold text-[#001931]">
            Your Installed Apps
          </h1>
          <p className="text-[16px] lg:text-[20px] font-normal  text-[#627382] mb-5">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ErrorPage;
