import React from "react";
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { useNavigate } from "react-router";

const AppCard = ({ app }) => {
  // console.log(app)
  const { image, title, ratingAvg, downloads,companyName, id} = app;
//-----------------------
 const navigate = useNavigate()

const handleAppDetail=()=>{
    navigate(`/app/${id}`)
    //--------------
}

  return (
    <div>
     
      <div onClick={handleAppDetail} className="card bg-base-100 p-2 shadow-sm h-[400px] hover:scale-105 transition ease-in-out">
        <figure className="h-[200px] overflow-hidden  rounded-[20px] ">
          <img className="w-full object-cover " src={image} alt="App" />
        </figure>
        <div className="card-body">
          <h2 className="text-[20px] font-medium">
            {title}:{companyName}
          </h2>

          <div className="card-actions justify-between mt-3">
            <div className="px-4 rounded-[5px]  py-2 flex items-center gap-1 text-[#00D390] bg-[#F1F5E8] font-medium ">
              <FiDownload />
              {downloads}M
            </div>
            <div className="px-4 rounded-[5px]  py-2 flex items-center gap-1 text-[#FF8811] bg-[#FFF0E1]">
              <FaStar />
              {ratingAvg}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
