import image from "../assets/bookingicon.png"

const How = ()=>{

  return(
    <>
    <div>
      <p className="text-center font-bold text-2xl mt-10">How It Works</p>
      <p className="text-center">The way we serve our service to our customer.</p>
      <div className="grid grid-cols-1 gap-y-4 md:grid-cols-2 lg:grid-cols-4 gap-x-4 py-5 px-10">

        <div className="bg-white p-4 rounded-xl flex justify-center">
         <div>
          <img src={image} alt="" />
          <p className="font-bold py-3">Booking Pick & Drop</p>
          <p>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
         </div>
        </div>

        <div className="bg-white p-4 rounded-xl">
          <img src={image} alt="" />
          <p className="font-bold py-3">Cash on Delivery</p>
          <p>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
        </div>

        <div className="bg-white p-4 rounded-xl">
          <img src={image} alt="" />
          <p className="font-bold py-3">Delivery Hub</p>
          <p>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
        </div>

        <div className="bg-white p-4 rounded-xl">
          <img src={image} alt="" />
          <p className="font-bold py-3">Booking SME and Corporate</p>
          <p>From personal packages to <br /> business shipments — we deliver <br /> on time, every time.</p>
        </div>
      </div>
    </div>
    </>
  )
}
export default How;