import Logo from "./Logo";
import { NavLink, Link } from "react-router";

const Navber = ()=>{
  const navElement =<> 
  <div className="flex flex-col lg:flex lg:flex-row lg:gap-7 text-[16px]">

  <NavLink to="/service" className={({isActive})=>(isActive ? "font-bold border-b-2" : "")}>Service</NavLink>

  <NavLink to="/coverage" className={({isActive})=>(isActive ? "font-bold border-b-2" : "")}>Coverage</NavLink>

  <NavLink to="/about" className={({isActive})=>(isActive ? "font-bold border-b-2" : "")}>About Us</NavLink>

  <NavLink to="/pricing" className={({isActive})=>(isActive ? "font-bold border-b-2" : "")}>Pricing</NavLink>

  <NavLink to="/bearider" className={({isActive})=>(isActive ? "font-bold border-b-2" : "")}>Be a Rider</NavLink>
  </div>
  </>
  return(
    <>
      <div className="navbar bg-base-100 shadow-sm rounded-b-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 z-1 mt-3 w-52 p-2 shadow ">
         {navElement} 
        
      </ul>
    </div>
    <Link to="/">
       <Logo></Logo>
    </Link>
 
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    {navElement} 
    </ul>
  </div>
  <div className="navbar-end gap-5">
    <button className="btn">Sign In</button>
    <button className="btn bg-[#CAEB66] font-bold">Be a Rider</button>
  </div>
</div>
    </>
  )
}
export default Navber;