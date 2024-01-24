"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { SelectOptions } from "@/app/components/SelectOptions";
import { InputChangeEvent, SelectChangeEvent } from "@/app/types/type";

const JobsList: React.FC = () => {
  const params = useParams();
  const [loading, setLoading] = useState<boolean>(true);
  const [jobs, setJobs] = useState<
    Array<{ id: string; [key: string]: string }>
  >([]);
  const [filteredJobs, setFilteredJobs] = useState<
    Array<{ id: string; [key: string]: string }>
  >([]);
  const [provinces, setProvinces] = useState<
    Array<{ id: string; [key: string]: string }>
  >([]);
  const [contractType, setContractType] = useState<
    Array<{ id: string; [key: string]: string }>
  >([]);
  const [locationType, setLocationType] = useState<
    Array<{ id: string; [key: string]: string }>
  >([]);
  const [jobCategories, setJobCategories] = useState<
    Array<{ id: string; [key: string]: string }>
  >([]);
  const [salaries, setSalaries] = useState<
    Array<{ id: string; [key: string]: string }>
  >([]);

  useEffect(() => {
    fetchData("provinces", setProvinces, setLoading);
    fetchData("contractTypes", setContractType, setLoading);
    fetchData("locationTypes", setLocationType, setLoading);
    fetchData("salaries", setSalaries, setLoading);
    fetchData("jobs", setJobs, setLoading);
    fetchData("jobcategories", setJobCategories, setLoading);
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
      jobs.filter((job: { id: string; [key: string]: string }) => {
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
      <SelectOptions
        handleParameterSelect={handleParameterSelect}
        selectedFilterParameter="selectedProvince"
        filterParameter={provinces}
        parameter="province"
      />
      <SelectOptions
        handleParameterSelect={handleParameterSelect}
        selectedFilterParameter="selectedContract"
        filterParameter={contractType}
        parameter="contract"
      />
      <SelectOptions
        handleParameterSelect={handleParameterSelect}
        selectedFilterParameter="selectedLocation"
        filterParameter={locationType}
        parameter="location"
      />
      <SelectOptions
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
          <SelectOptions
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
        {jobs.map((job: { id: string; [key: string]: string }) => (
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
              <div className="text-sm text-neutral-700 mb-4">
                {job.location}
              </div>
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

const fetchData = (
  filterParameter: string,
  setFilteredData: React.Dispatch<
    React.SetStateAction<Array<{ id: string; [key: string]: string }>>
  >,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  fetch(`/api/${filterParameter}`)
    .then((res) => res.json())
    .then((data) => {
      // Set loading to false after receiving the response
      setLoading(false);

      setFilteredData(
        data[filterParameter].map(
          (item: { id: string; [key: string]: string }) => item,
        ),
      );
    })
    .catch((error) => {
      // Handle error and set loading to false
      console.error("Error fetching data:", error);
      setLoading(false);
    });
};
