import service from "../assets/service.png"

const SingleService = ({singleData})=>{
  const {title , description} = singleData;
  return(
    <>
      <div className="card bg-base-100 w-68 shadow-sm">
  <figure className="pt-3">
    <img
      src={service}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title text-center"> {title} </h2>
    <p> {description} </p>
  </div>
</div>
    </>
  )
}
export default SingleService;