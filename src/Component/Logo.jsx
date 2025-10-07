import logo from "../assets/logo.png"

const Logo = ()=>{
  return(
    <>
    <div className="flex items-end">
      <img src={logo} alt="" />
      <p className="font-extrabold text-2xl -ml-3">Profast</p>
    </div>
    </>
  )
}
export default Logo;