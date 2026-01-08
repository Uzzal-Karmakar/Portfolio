import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const items = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/About",
    },
    {
      name: "Projects",
      path: "/Projects",
    },
    {
      name: "Services",
      path: "/Services",
    },
    {
      name: "Contact",
      path: "/Contact",
    },
  ];

  return (
    <div>
      <div className="navbar bg-black text-white shadow-sm py-5 px-4 rounded-b-xl text-xl">
        <div className="navbar-start">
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
              className="menu menu-sm dropdown-content bg-base-100  rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {items?.map((item, index) => (
                <li key={index}>
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <a className="btn btn-neutral text-xl">
            WILLSON BROCK
            <sup className="border border-white rounded-full text-white p-1.5 h-6 w-6 flex justify-center items-center">
              R
            </sup>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {items?.map((item, index) => (
              <li key={index}>
                <Link to={item.path}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn text-white bg-black border border-white rounded-2xl px-5 hover:bg-green-400 text-lg hover:text-black ">
            Contact me
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
