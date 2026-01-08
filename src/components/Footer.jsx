import { MoveRightIcon } from 'lucide-react';
import { Link } from "react-router";
const Footer = () => {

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
    <div className='mb-5 rounded-xl'>


<div className="py-15  text-white bg-black rounded-t-xl">
        <div className="flex flex-col jjustify-center items-center gap-5">
          <p className="flex items-center text-xl border w-60 justify-center rounded-full  gap-2">
            <span className="h-4 w-4 bg-lime-500 rounded-full"></span>
            Have Project in Mind?
          </p>
          <h1 className="text-7xl text-center">
            Let’s Turn your Ideas <br /> into Reality
          </h1>
          <h1 className="flex gap-3 items-center justify-center text-3xl mt-5">
            <MoveRightIcon className="flex items-center justify-center " />
            <u>hello@wilsonbrock.com</u>
          </h1>
        </div>
      </div>

      <footer className="flex justify-center items-center  bg-black shadow rounded-b-xl">
        <div className=" text-white shadow-sm py-5 px-4 rounded-b-xl text-xl">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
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
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 text-xl">
              {items?.map((item, index) => (
                <li key={index}>
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default Footer