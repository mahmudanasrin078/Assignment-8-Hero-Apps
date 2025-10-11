import React, { useState } from "react";
import useApps from "../Hook/useApps";
import { Link } from "react-router";
import AppCard from "../components/AppCard";
import { CiSearch } from "react-icons/ci";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";

const Apps = () => {
  const { apps, loading, setLoading } = useApps();

  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();
  const searchedApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  console.log(loading);
  //console.log(searchedApps);

  return (
    <div>
      {/* --------------------- */}

      <div className="bg-[#f5f5f5]">
        <div className="max-w-[1200px] mx-auto py-[50px] ">
          <div className="text-center  ">
            <h1 className="md:text-[48px] font-bold text-[#001931] text-[25px]">
              Our All Applications
            </h1>
            <p className="text-[16px] font-normal md:text-[20px] text-[#627382] mb-5 p-2">
              Explore All Apps on the Market developed by us. We code for
              Millions
            </p>
          </div>

          <div className="md:flex justify-between py-5 pl-3 items-center">
            <h1 className="font-semibold text-[24px] text-[#001931]">
              <span>({searchedApps.length})</span> Apps Found
            </h1>

            <label className="input">
              <CiSearch />
              <input
                value={search}
                onChange={(e) => {
                  setLoading(true);
                  const value = e.target.value;
                  toast.success(`Search Now`);

                  setTimeout(() => {
                    setLoading(false);
                    setSearch(value);
                  }, 500);
                }}
                type="search"
                placeholder="Search Apps"
              />
            </label>
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-[4px]  mb-10 ">
              {searchedApps.map((app) => (
                <AppCard key={app.id} app={app}></AppCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Apps;
