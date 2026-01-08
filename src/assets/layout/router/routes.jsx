import { createBrowserRouter } from "react-router";
import Mainlayout from "../Mainlayout";
import App from "../../../App";
import About from "../../../components/About";
import Services from "../../../components/Services";
import Projects from "../../../components/Projects";
import Contact from "../../../components/Contact";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: "/About",
        element: <About />,
      },
      {
        path: "/Projects",
        element: <Projects />,
      },
      {
        path: "/Services",
        element: <Services />,
      },
      {
        path:"/Contact",
        element:<Contact />
      }
    ],
  },
]);
