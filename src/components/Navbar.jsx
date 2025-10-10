import React from "react";
import giticon from "../assets/giticon.png";
import logo from "../assets/logo.png";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar  max-w-[1200px] mx-auto">
        <div className="navbar-start ">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-medium text-[16px]"
            >
              <li>
                <NavLink to="/"className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')} > Home</NavLink>
              </li>
              <li>
                <NavLink to="/apps" className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}> Apps</NavLink>
              </li>
              <li>
                <NavLink to="/installation" className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}> Installation</NavLink>
              </li>
            </ul>
          </div>

          <Link to="/" className="flex justify-center items-center gap-1">
            <img className="w-[40px] h-[40px]" src={logo} alt="" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-[16px] font-bold ">
              {" "}
              HERO.IO
            </span>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-medium text-[16px] hover:text-[]">
            <li>
              <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}> Home</NavLink>
            </li>
            <li>
              <NavLink to="/apps" className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}> Apps</NavLink>
            </li>
            <li>
              <NavLink to="/installation" className={({ isActive }) => (isActive ? 'active-link' : 'inactive-link')}> Installation</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a target="_blank"
            className="btn text-white  bg-[linear-gradient(to_right,_#632EE3,_#9F62F2)]"
            href="https://github.com/mahmudanasrin078"
          >
            <img className="" src={giticon} alt="" /> Contribute
          </a>
        </div>
      </div>
    </div>

  );
};

export default Navbar;
