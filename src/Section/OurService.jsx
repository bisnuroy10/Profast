import { useEffect, useState } from "react";
import SingleService from "../Component/SingleService";

const OurService = ()=>{
  const [data , setData] = useState([])
  
  useEffect(()=>{
    fetch("/Data.json")
    .then((res)=>res.json())
    .then((data)=> setData(data))
  },[])
  
  return(
    <>
    <div className="bg-[#03373D] rounded-md my-10 py-10">
    <p className="text-white text-center font-bold text-2xl ">Our Service</p>
    <p className="text-center text-white">Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to <br /> business shipments — we deliver on time, every time. </p>
    <div className="w-8/12 mx-auto grid md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-x-20 gap-y-8 mt-8">
      {
        data?.map((singleData)=> <SingleService singleData={singleData} key={singleData.id}></SingleService>)
      }
    </div>
    </div>
    </>
  )
}
export default OurService;