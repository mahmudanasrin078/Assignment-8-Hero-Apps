import React from "react";
import { Link, useRouteError } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import errorImg from "../assets/error-404.png";

const ErrorPage = () => {
  const error = useRouteError();
  console.log(error);
  return (
    <>
      <Navbar />

      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <img
          className="w-[250px] lg:w-[400px] mx-auto mb-6"
          src={errorImg}
          alt="404 Error"
        />
        <div className="text-center ">
          <h1 className=" text-[20px] pt-3 lg:text-[48px] font-bold text-[#001931]">
            Oops, page not found!
          </h1>
          <p className="text-[16px] lg:text-[20px] font-normal  text-[#627382] mb-5">
            The page you are looking for is not available.
          </p>
          <Link
            to="/"
            className="btn text-[16px] font-semibold   text-white  bg-[linear-gradient(to_right,_#632EE3,_#9F62F2)]"
          >
            Go Back!
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ErrorPage;
