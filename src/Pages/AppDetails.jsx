import React from "react";
import { useParams } from "react-router";
import useApps from "../Hook/useApps";
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import like from "../assets/like.png";

const AppDetails = () => {
  //-------------
  const { id } = useParams();

  const { apps, loading, error } = useApps();
  //console.log(id); title, rating, downloads, reviews
  const app = apps.find((a) => String(a.id) === id);
  console.log(app);
  if (loading) return <p className="p-10">Loading app details...</p>;
  if (!app) return <p className="p-10 text-red-500">App not found!</p>;
  //if (error) return <p>error</p>;

  const { image, title, ratingAvg, downloads, reviews } = app || {};
  //-------------------
  const handleToAddInstallation = () => {
    const existingList = JSON.parse(localStorage.getItem("install"));

    //console.log(existingList) ;

    let updatedList = [];

    if (existingList) {
      //const isDuplicate = existingList.some((a) => a.id === a.id);
      // if (isDuplicate) return alert(" all ready existing ");
      updatedList = [...existingList, app];
    } else {
      updatedList.push(app);
    }

    localStorage.setItem("install", JSON.stringify(updatedList));
  };

  return (
    <div className="bg-[#f5f5f5]">
      <div className="card flex-column lg:card-side max-w-[1200px] mx-auto p-10 bg-[#f5f5f5] ">
        <figure className="grid grid-cols-1">
          <img src={image} alt="Movie" />
        </figure>
        <div className="card-body grid-cols-1 pr-3">
          <div>
            <h2 className="card-title font-bold text-[32px] text-[#001931]">
              {title}
            </h2>
            <h3 className="text-[20px] text-[#627382]">
              Developed by{" "}
              <span className="text-[#632EE3] font-semibold  ">
                {" "}
                productive.io
              </span>
            </h3>
          </div>
          <div className="divider"></div>
          <div className="grid grid-cols-3">
            <div>
              <span className="text-[#00827A] text-[40px] font-extrabold">
                {" "}
                <FiDownload />
              </span>
              <p className="text-[#001931] font-normal">Downloads</p>
              <h3 className="text-[40px] font-extrabold">{downloads}M</h3>
            </div>

            <div>
              <span className="text-[#FF8811] text-[40px] font-extrabold">
                {" "}
                <FaStar />
              </span>
              <p>Average Rating</p>
              <h3 className="text-[40px] font-extrabold">{ratingAvg}</h3>
            </div>

            <div>
              <img src={like} alt="" />
              <p>Total Reviews</p>
              <h3 className="text-[40px] font-extrabold">{reviews}K</h3>
            </div>
          </div>

          <div className="card-actions justify-start mt-9 ">
            <button
              onClick={handleToAddInstallation}
              className="btn rounded-[5px] text-white bg-[#00D390]"
            >
              Install Now (291 MB)
            </button>
          </div>
        </div>
      </div>

      <div className="divider"></div>
    </div>
  );
};

export default AppDetails;
