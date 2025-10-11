import React, { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ErrorPage from "./ErrorPage";

const Installation = () => {
  const [appList, setAppList] = useState([]);

  const [sortInstall, setSortInstall] = useState("none");
  console.log(appList);
  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("install"));

    if (saveList) setAppList(saveList);
  }, []);

  if (!appList.length) return <p>No Data Available</p>;

  const sortedItem = (() => {
    if (sortInstall === "size-asc") {
      return [...appList].sort((a, b) => a.downloads - b.downloads);
    } else if (sortInstall === "price-desc") {
      return [...appList].sort((a, b) => b.downloads - a.downloads);
    } else {
      return appList;
    }
  })();

  const handleRemoveApp = (id) => {
    const existingList = JSON.parse(localStorage.getItem("install"));

    let updatedList = existingList.filter((a) => a.id !== id);

    //for ui instant update
    setAppList(updatedList);

    localStorage.setItem("install", JSON.stringify(updatedList));
  };

  return (

    
    <div className="bg-[#f5f5f5]">
        
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center ">
          <h1 className=" text-[20px] pt-3 lg:text-[48px] font-bold text-[#001931]">
            Your Installed Apps
          </h1>
          <p className="text-[16px] lg:text-[20px] font-normal  text-[#627382] mb-5">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="pl-2 md:pl-0 lg:flex justify-between py-5 items-center ">
          <h1 className="font-semibold text-[24px] text-[#001931] pl-2">
            <span>{sortedItem.length}</span> Apps Found
          </h1>
          {/* 
          <button "></button> */}
          <label className="form-control w-full max-w-xs text-[#627382] text-[16px]">
            <select
              className=" select select-bordered"
              value={sortInstall}
              onChange={(e) => setSortInstall(e.target.value)}
            >
              <option value="none"> Sort By Size</option>
              <option value="size-asc">Low-High </option>
              <option value="price-desc">High-Low </option>
            </select>
          </label>
        </div>
        {/* //--------------------- */}

        {sortedItem.map((a, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-2 lg:p-5 m-2 rounded-[8px] bg-white"
          >
            <div className="mb-2">
              <div className="flex  items-center lg:gap-5">
                <img
                  className="w-[80px] rounded-[16px] p-2"
                  src={a.image}
                  alt=""
                />

                <div className="">
                  <h1 className="font-medium lg:text-[20px] text-[#001931] mb-2">
                    {a.title}
                  </h1>
                  <div className="flex gap-1 md:gap-3 ">
                    <div className="flex gap-1 items-center">
                      <span className="text-[#00827A] font-medium   md:text-[20px]">
                        {" "}
                        <FiDownload />
                      </span>

                      <h3 className="md:font-medium text-[16px] text-[#001931] ">
                        {a.downloads}M
                      </h3>
                    </div>

                    <div className="flex gap-1 items-center">
                      <span className="text-[#FF8811] md:font-medium text-[16px]">
                        {" "}
                        <FaStar />
                      </span>

                      <h3 className="md:font-medium  text-[16px] text-[#001931]">
                        {a.ratingAvg}
                      </h3>
                    </div>
                    <div className="flex gap-1 items-center">
                      <p className="text-[#001931] text-[16px] md:font-medium">
                        {" "}
                        {a.size}MB
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <button
                onClick={() => handleRemoveApp(a.id)}
                className="btn bg-[#00D390] text-white"
              >
                {" "}
                Uninstall
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* chart */}

      {/* <div className=" space-y-6">
        <h3 className=" text-xl font-semibold">wishlist</h3>
        <div className=" bg-base-100 border rounded-xl p-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart width={500} height={300} data={appList}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div> */}
    </div>
  );
};

export default Installation;
