import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import Service from "../Pages/Service";
import Coverage from "../Pages/Coverage";
import AboutUs from "../Pages/AboutUs";
import Pricing from "../Pages/Pricing";
import BeaRider from "../Pages/BeaRider";


const router = createBrowserRouter([
  {
    path: "/",
    Component : Root,
    children : [
      {
        index : true,
        Component : Home,
      },
      {
        path : "/service",
        Component : Service
      },
      {
        path : "/coverage",
        Component : Coverage
      },
      {
        path : "/about",
        Component : AboutUs
      },
      {
        path : "/pricing",
        Component : Pricing
      },
      {
        path : "/bearider",
        Component : BeaRider
      }
    ]
  },
]);

export default router;


