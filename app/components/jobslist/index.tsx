"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import SelectOptions from "@/app/components/SelectOptions";
import { InputChangeEvent, SelectChangeEvent } from "@/app/types/type";
import {
  Job,
  JobCategory,
  ContractType,
  Province,
  Salary,
  LocationType,
} from "../../types/jobDetailsTypes/type";
import FetchData from "@/app/components/fetchdata";

const JobsList: React.FC = () => {
  const params = useParams();
  const [loading, setLoading] = useState<boolean>(true);
  const [jobs, setJobs] = useState<Array<Job>>([]);
  const [filteredJobs, setFilteredJobs] = useState<Array<Job>>([]);
  const [provinces, setProvinces] = useState<Array<Province>>([]);
  const [contractType, setContractType] = useState<Array<ContractType>>([]);
  const [locationType, setLocationType] = useState<Array<LocationType>>([]);
  const [jobCategories, setJobCategories] = useState<Array<JobCategory>>([]);
  const [salaries, setSalaries] = useState<Array<Salary>>([]);

  useEffect(() => {
    FetchData<Province>("provinces", setProvinces, setLoading);
    FetchData<ContractType>("contractTypes", setContractType, setLoading);
    FetchData<LocationType>("locationTypes", setLocationType, setLoading);
    FetchData<Salary>("salaries", setSalaries, setLoading);
    FetchData<Job>("jobs", setJobs, setLoading);
    FetchData<JobCategory>("jobcategories", setJobCategories, setLoading);
  }, []);

  const handleParameterSelect = async (
    selectedFilterParameter: string,
    event: SelectChangeEvent,
  ) => {
    const filterParams: { [key: string]: string } = {};
    filterParams[selectedFilterParameter] = event.target.value;

    const res = await fetch("/api/filteredjobs", {
      method: "POST",
      body: JSON.stringify(filterParams),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      const data = await res.json();
      if (selectedFilterParameter == "selectedCategory") {
        setFilteredJobs(data.jobs);
      } else {
        setJobs(data.jobs);
      }
    }
  };

  const handleSearchChange = (event: InputChangeEvent) => {
    const searchValue = event.target.value.toLowerCase();

    setFilteredJobs(
      jobs.filter((job: Job) => {
        const jobTitle = job.jobTitle.toLowerCase();
        const companyName = job.companyName.toLowerCase();
        const description = job.description.toLowerCase();

        return (
          jobTitle.includes(searchValue) ||
          companyName.includes(searchValue) ||
          description.includes(searchValue)
        );
      }),
    );
  };

  const handleSearch = () => {
    setJobs(filteredJobs);
  };
  if (loading) {
    return <div>loading...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center  w-6/12  ">
      <SelectOptions<Province>
        handleParameterSelect={handleParameterSelect}
        selectedFilterParameter="selectedProvince"
        filterParameter={provinces}
        parameter="province"
      />
      <SelectOptions<ContractType>
        handleParameterSelect={handleParameterSelect}
        selectedFilterParameter="selectedContract"
        filterParameter={contractType}
        parameter="contract"
      />
      <SelectOptions<LocationType>
        handleParameterSelect={handleParameterSelect}
        selectedFilterParameter="selectedLocation"
        filterParameter={locationType}
        parameter="location"
      />
      <SelectOptions<Salary>
        handleParameterSelect={handleParameterSelect}
        selectedFilterParameter="selectedSalary"
        filterParameter={salaries}
        parameter="salary"
      />

      <div className="flex items-center">
        <input
          type="text"
          placeholder="Search..."
          className="p-2 border border-gray-300  mr-2 rounded focus:outline-none"
          onChange={handleSearchChange}
        />
        <div className="my-4 w-max items-center ">
          <SelectOptions<JobCategory>
            handleParameterSelect={handleParameterSelect}
            selectedFilterParameter="selectedCategory"
            filterParameter={jobCategories}
            parameter="jobCategory"
          />
        </div>

        <button
          className="p-2 bg-blue-700 text-white  rounded focus:outline-none"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      <div className="">
        {jobs.map((job: Job) => (
          <div
            key={job.id}
            className={`border p-4 rounded m-4 ${
              job.id === params.id ? "border-blue-500" : "border"
            }`}
          >
            <Link
              href={`/jobs/${job.id}`}
              scroll={false}
              className=" text-right "
            >
              <div className="text-lg font-medium text-neutral-700 mb-4">
                {job.jobTitle}
              </div>
              <div className="text-sm text-neutral-700 mb-2">
                {job.companyName}
              </div>
              {/*<div className="text-sm text-neutral-700 mb-4">*/}
              {/*  {job.location}*/}
              {/*</div>*/}
              <div className="text-sm text-neutral-500 leading-6 line-clamp-3">
                {job.description}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobsList;
