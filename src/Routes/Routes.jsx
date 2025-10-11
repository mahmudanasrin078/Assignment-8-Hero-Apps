import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import MainLayouts from "../Layouts/MainLayouts";
import ErrorPage from "../Pages/ErrorPage";
import AppDetails from "../Pages/AppDetails";
import LoadingSpinner from "../components/LoadingSpinner";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts />,
    errorElement: <ErrorPage />,

    hydrateFallbackElement: <LoadingSpinner />,

    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader: () => fetch("../appdata.json"),
      },
      {
        path: "/apps",
        element: <Apps />,
      },
      {
        path: "/installation",
        element: <Installation />,
      },
      {
        path: "/app/:id",
        element: <AppDetails />,
      },
    ],
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);
