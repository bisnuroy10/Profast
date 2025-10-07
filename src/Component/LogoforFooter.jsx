import logo from "../assets/logo.png"

const LogoforFooter = ()=>{
  return(
    <>
    <div className="flex items-end">
      <img src={logo} alt="" />
      <p className="font-extrabold text-2xl -ml-3 text-white">Profast</p>
    </div>
    </>
  )
}
export default LogoforFooter;