import Header from "../Component/Header";
import How from "../Section/How";
import OurService from "../Section/OurService";

const Home = ()=>{
  return(
    <>
    <div className="mt-5 mb-10">
      <Header></Header>
      <How></How>
      <OurService></OurService>
    </div>
    </>
  )
}
export default Home;