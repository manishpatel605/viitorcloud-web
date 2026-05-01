"use client";
import { Close, Filter } from "@/icons";
import { Button, IconButton, Typography } from "@/packages/core";
import { useState } from "react";
import FilterData from "../FilterData";
import { FilterList, FilterLocation } from "../FilterList";

export default function Openings({ data: filterInfo }) {
  const [filters, setFilters] = useState({
    Experience: [],
    Skills: [],
    Location: [],
  });
  const [filterShow, setFilterShow] = useState(false);

  const { Experience, Skills, Location } = filters;
  const filterArray = Object.entries(filters);
  const filterData = filterArray.some(([_, value]) => value.length)
    ? filterInfo.openings.filter(
        ({ skills, location, experience }) =>
          Skills.includes(skills) ||
          Location.includes(location) ||
          Experience.includes(experience)
      )
    : filterInfo.openings;
  const filterDataLength = filterData.length;

  const isFilterApplied = filterArray.some(([_, value]) => value.length);
  const handleFilterShow = () => {
    setFilterShow(!filterShow);
  };
  const resetFilter = () => {
    setFilters({ Experience: [], Skills: [], Location: [] });
  };
  return (
    <div>
      <div
        onClick={handleFilterShow}
        className={` w-full h-screen transition-all right-0 bg-black-900/80 fixed top-0 z-[999] md:hidden ${
          filterShow ? "-translate-x-0 " : "translate-x-full md:translate-x-0"
        }`}
      ></div>
      <div className="grid grid-cols-12 md:gap-8">
        <div
          className={`lg:col-span-3 md:col-span-4 col-span-12 md:relative transition-all right-0 md:right-auto duration-250 fixed min-w-[250px] md:min-w-auto top-0 h-screen overflow-auto md:h-auto z-[9999] md:z-[10] md:p-0  md:bg-transparent bg-white ${
            filterShow ? "-translate-x-0 " : "translate-x-full md:translate-x-0"
          }`}
        >
          <div className="md:pr-5 h-full">
            <div className="sticky top-0 md:bg-transparent bg-white md:p-0 z-10">
              <div className="text-left md:hidden min-h-[66px] flex items-center">
                <IconButton
                  icon={<Close />}
                  className="!p-2 min-h-min ml-5"
                  onClick={handleFilterShow}
                />
              </div>
              <div className="flex items-center justify-between px-5 md:p-0 md:pb-8 pb-2 ">
                <Typography size={22} className="text-black-900">
                  Filters
                </Typography>
                <Button
                  label="Reset all"
                  size="extraSmall"
                  intent="label"
                  className="text-body7 px-0 text-indigo-900 bg-transparent"
                  onClick={resetFilter}
                />
              </div>
            </div>
            <div className="flex flex-col justify-between md:h-auto h-[88vh] p-5 md:p-0">
              <div>
                <FilterList
                  filters={filters}
                  setFilters={setFilters}
                  listData={filterInfo?.filterData}
                />
              </div>
              {isFilterApplied && (
                <Button
                  intent="whiteOutline"
                  onClick={handleFilterShow}
                  className="md:hidden block"
                  label={`See all ${filterData?.length} results`}
                ></Button>
              )}
            </div>
          </div>
        </div>
        <div className="lg:col-span-9 md:col-span-8 col-span-12">
          <div className="grid grid-cols-12">
            <div className="md:col-span-8 col-span-12">
              <FilterLocation
                filters={filters}
                setFilters={setFilters}
                item={filterInfo?.filterLocation}
              />
            </div>
            <div className="md:col-span-4 col-span-12">
              <div
                className={`mb-8 flex items-center justify-between md:justify-end`}
              >
                <Typography className="text-black-600 w-max" size={20}>
                  {filterData?.length} Openings
                </Typography>
                <IconButton
                  className="md:hidden border-0 !px-2"
                  icon={<Filter className="xl:w-[26px] w-5" />}
                  size="small"
                  intent="primaryFill"
                  onClick={handleFilterShow}
                />
              </div>
            </div>
          </div>
          <FilterData
            data={filterData}
            filterShow={filterShow}
            handleFilterShow={handleFilterShow}
          />
        </div>
      </div>
    </div>
  );
}
