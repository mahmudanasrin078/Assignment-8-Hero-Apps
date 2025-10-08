import React from "react";
import logo from "../assets/logo.png";
const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal bg-black text-white p-10 ">
        <aside className="w-[400px]">
          <img className="w-[40px]" src={logo} alt="" />
          <h2 className=" md:text-[23px]  lg:text-[37px] font-bold ">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] ">
              {" "}
              HERO.IO
            </span>{" "}
          </h2>
          <p className="md:text-[16px] font-normal text-[#627382] mt-2 ">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
      </footer>
      <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
        <aside className="">
          <p>
            Copyright © {new Date().getFullYear()} - All right reserved by
            HERO.IO
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
