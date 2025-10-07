import { Outlet } from "react-router";
import Footer from "../Component/Footer";
import Navber from "../Component/Navber";

const Root = ()=>{
  return(
    <>
    <div className="w-11/12 mx-auto">
    <Navber></Navber>

        <Outlet></Outlet>

    <Footer></Footer>
    </div>
    </>
  )
}
export default Root;