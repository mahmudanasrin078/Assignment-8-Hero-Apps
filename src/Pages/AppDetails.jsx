import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import useApps from "../Hook/useApps";
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import like from "../assets/like.png";
import toast from "react-hot-toast";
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
import appError from "../assets/app-error.png";

const AppDetails = () => {
  //-------------
  const { id } = useParams();

  const { apps, loading } = useApps();

  //console.log(id);
  //--------------
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (apps.length > 0) {
      const foundApp = apps.find((a) => String(a.id) === id);
      setApp(foundApp);
      const installedList = JSON.parse(localStorage.getItem("install")) || [];
      const alreadyInstalled = installedList.some((a) => a.id === foundApp?.id);
      setIsInstalled(alreadyInstalled);
    }
  }, [apps, id]);
  //----------

  // const app = apps.find((a) => String(a.id) === id);
  // console.log(app);
  if (loading) return <p className="p-10">Loading app details...</p>;
  if (!app) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center pb-9 px-4">
        <img
          className="w-[250px] lg:w-[400px] mx-auto mb-6"
          src={appError}
          alt="404 Error"
        />
        <div className="text-center ">
          <h1 className=" text-[20px] pt-3 lg:text-[48px] font-bold text-[#001931]">
            OPPS!! APP NOT FOUND
          </h1>
          <p className="text-[16px] lg:text-[20px] font-normal  text-[#627382] mb-5">
            The App you are requesting is not found on our system. please try
            another apps
          </p>
          <Link
            to="/apps"
            className="btn  text-[16px] font-semibold   text-white  bg-[linear-gradient(to_right,_#632EE3,_#9F62F2)]"
          >
            Go Back!
          </Link>
        </div>
      </div>
    );
  }

  const { image, title, ratingAvg, downloads, reviews, description, size } =
    app || {};
  //-------------------

  const handleToAddInstallation = () => {
    const existingList = JSON.parse(localStorage.getItem("install")) || [];

    const isDuplicate = existingList.some((a) => a.id === app.id);
    if (isDuplicate) {
      setIsInstalled(true);
      return toast.error("All ready installed");
    }

    const updatedList = [...existingList, app];
    localStorage.setItem("install", JSON.stringify(updatedList));

    setIsInstalled(true);
    toast.success(`${title} Installed Now`);
  };

  // const handleToAddInstallation = () => {
  //   const existingList = JSON.parse(localStorage.getItem("install"));

  //   //console.log(existingList) ;

  //   let updatedList = [];

  //   if (existingList) {
  //     const isDuplicate = existingList.some((a) => a.id === app.id);
  //     if (isDuplicate) return alert(" All ready existing ");
  //     updatedList = [...existingList, app];
  //   } else {
  //     updatedList.push(app);
  //   }

  //   localStorage.setItem("install", JSON.stringify(updatedList));
  // };

  return (
    <div className="bg-[#f5f5f5] ">
      <div className="card flex-column lg:card-side max-w-[1200px] mx-auto p-10 bg-[#f5f5f5] ">
        <figure className="grid grid-cols-1 overflow-hidden h-84 ">
          <img className="w-full object-cover" src={image} alt="Movie" />
        </figure>
        <div className="card-body grid-cols-1 pr-3">
          <div>
            <h2 className="card-title text-[25px] font-bold md:text-[32px] text-[#001931]">
              {title}
            </h2>
            <h3 className=" text-[16px] md:text-[20px] text-[#627382]">
              Developed by{" "}
              <span className="text-[#632EE3] font-semibold  ">
                {" "}
                productive.io
              </span>
            </h3>
          </div>
          <div className="divider"></div>
          <div className="grid grid-cols-3">
            <div className="">
              <span className="text-[#00827A] text-[40px] font-extrabold">
                {" "}
                <FiDownload />
              </span>
              <p className="text-[#001931] font-normal">Downloads</p>
              <h3 className="text-[30px] md:text-[40px] md:font-extrabold">
                {downloads}M
              </h3>
            </div>

            <div>
              <span className="text-[#FF8811] text-[40px] font-extrabold">
                {" "}
                <FaStar />
              </span>
              <p>Average Rating</p>
              <h3 className="text-[30px] md:text-[40px] md:font-extrabold">
                {ratingAvg}
              </h3>
            </div>

            <div>
              <img src={like} alt="" />
              <p>Total Reviews</p>
              <h3 className="text-[30px] md:text-[40px] md:font-extrabold">
                {reviews}K
              </h3>
            </div>
          </div>

          <div className="card-actions justify-start mt-9 ">
            <button
              onClick={handleToAddInstallation}
              disabled={isInstalled}
              className={`btn rounded-[5px] text-white px-6 py-3  ${
                isInstalled ? "bg-[#00D390] " : "bg-[#00D390] text-black"
              } `}
            >
              {isInstalled ? "Installed" : `Install Now (${size} MB)`}
            </button>
          </div>
        </div>
      </div>

      <div className="divider"></div>
      {/* chart */}
      <div className="space-y-3 max-w-[1200px] mx-auto">
        <div className="rounded-xl p-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              layout="vertical"
              width={500}
              height={400}
              data={app.ratings}
              margin={{
                top: 20,
                right: 20,
                bottom: 20,
                left: 20,
              }}
            >
              <CartesianGrid stroke="#f5f5f5" />
              <XAxis dataKey="count" type="category" />
              <YAxis dataKey="name" type="category" scale="band" />
              <Tooltip />
              <Legend />
              {/* <Area dataKey="ratings" fill="#8884d8" stroke="#8884d8" /> */}
              <Bar dataKey="count" barSize={20} fill="#FF8811" />
              {/* // <Line dataKey="uv" stroke="#ff7300" /> */}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="divider"></div>
      {/* description */}
      <div className="space-y-3 max-w-[1200px] mx-auto py-[50px]  p-5">
        <h1 className="font-semibold text-[24px] ">Description</h1>
        <p className="text-[#627382] text-[20px] pb-9">{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
