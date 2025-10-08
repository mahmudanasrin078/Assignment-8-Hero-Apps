import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import MainLayouts from "../Layouts/MainLayouts";
import ErrorPage from "../Pages/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts />,
    errorElement:<ErrorPage/>,

    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader:()=>fetch('../appdata.json')
      },
      {
        path: "/apps",
        element: <Apps />,
      },
      {
        path: "/installation",
        element: <Installation />,
      },
    ],
  },
//   {
//     path:'*',
//     element:<ErrorPage/>
//   }
]);
