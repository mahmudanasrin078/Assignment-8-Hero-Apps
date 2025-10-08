import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import app from "../assets/app.png";
import google from "../assets/google.png";
import hero from "../assets/hero.png";
import { useLoaderData } from "react-router";

const Home = () => {
    const apps= useLoaderData()
    console.log(apps)
  return (
    <div>
      <div className="card max-w-[1200px] mx-auto  ">
        <div className="card-body items-center text-center space-y-4">
          <h2 className=" md:text-[43px]  lg:text-[72px] font-bold ">
            We Build <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] ">
              {" "}
              Productive
            </span>{" "}
            Apps
          </h2>
          <p className="md:text-[16px]  lg:text-[20px] font-normal text-[#627382] px-9">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <div className="card-actions justify-end">
            <a
              className="btn lg:text-[20px] font-semibold"
              href="https://play.google.com/store/games?hl=en"
            >
              <img src={google} alt="" /> Google Play
            </a>
            <a
              className="btn text-[20px] font-semibold"
              href="https://www.apple.com/app-store/"
            >
              <img src={app} alt="" /> App Store
            </a>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center ">
        <img src={hero} alt="" />
      </div>
      {/* -------- */}
      <div className="text-white  bg-[linear-gradient(to_right,_#632EE3,_#9F62F2)] text-center  py-[80px]">
        <h2 className="text-[48px] font-bold mb-6">
          Trusted by Millions, Built for You
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div>
            <p className="text-[16px] font-normal">Total Downloads</p>
            <h2 className="text-[64px] font-extrabold">29.6M</h2>
            <p className="text-[16px] font-normal">21% more than last month</p>
          </div>
          <div>
            <p className="text-[16px] font-normal">Total Reviews</p>
            <h2 className="text-[64px] font-extrabold">906K</h2>
            <p className="text-[16px] font-normal">40% more than last month</p>
          </div>
          <div>
            <p className="text-[16px] font-normal">Active Apps</p>
            <h2 className="text-[64px] font-extrabold">123+</h2>
            <p className="text-[16px] font-normal">31 more will Launch</p>
          </div>
        </div>
      </div>




    </div>
  );
};

export default Home;
