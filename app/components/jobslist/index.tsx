"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

// @ts-ignore
const JobsList = () => {
  const params = useParams();
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [contractType, setContractType] = useState([]);
  const [locationType, setLocationType] = useState([]);
  const [jobCategories, setJobCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [salaries, setSalaries] = useState([]);

  useEffect(() => {
    fetch("/api/provinces")
      .then((res) => res.json())
      .then((data) => setProvinces(data.provinces.map((item: any) => item)));
  }, []);

  useEffect(() => {
    fetch("/api/contractTypes")
      .then((res) => res.json())
      .then((data) =>
        setContractType(data.contractTypes.map((item: any) => item)),
      );
  }, []);

  useEffect(() => {
    fetch("/api/locationTypes")
      .then((res) => res.json())
      .then((data) =>
        setLocationType(data.locationTypes.map((job: any) => job)),
      );
  }, []);

  useEffect(() => {
    fetch("/api/jobcategories")
      .then((res) => res.json())
      .then((data) => setJobCategories(data.jobs.map((job: any) => job)));
  }, []);

  useEffect(() => {
    fetch("/api/salaries")
      .then((res) => res.json())
      .then((data) => setSalaries(data.salaries.map((job: any) => job)));
  }, []);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data.jobs));
  }, []);

  const handleProvinceSelect = async (event: any) => {
    const res = await fetch("/api/filteredjobs", {
      method: "POST",
      body: JSON.stringify({ selectedProvince: event.target.value }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      const data = await res.json();
      setJobs(data.jobs);
    }
  };

  const handleContractSelect = async (event: any) => {
    const res = await fetch("/api/filteredjobs", {
      method: "POST",
      body: JSON.stringify({ selectedContract: event.target.value }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      const data = await res.json();
      setJobs(data.jobs);
    }
  };
  const handleLocationSelect = async (event: any) => {
    const res = await fetch("/api/filteredjobs", {
      method: "POST",
      body: JSON.stringify({ selectedLocation: event.target.value }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      const data = await res.json();
      setJobs(data.jobs);
    }
  };

  const handleSalarySelect = async (event: any) => {
    setSelectedCategory(event.target.value);

    const res = await fetch("/api/filteredjobs", {
      method: "POST",

      body: JSON.stringify({ selectedSalary: event.target.value }),

      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      const data = await res.json();
      setFilteredJobs(data.jobs);
    }
  };

  const handleCategoryChange = async (event: any) => {
    setSelectedCategory(event.target.value);

    const res = await fetch("/api/filteredjobs", {
      method: "POST",

      body: JSON.stringify({ selectedCategory: event.target.value }),

      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      const data = await res.json();
      setFilteredJobs(data.jobs);
    }
  };
  const handleSearchChange = (event: any) => {
    const searchValue = event.target.value.toLowerCase();

    // Filter jobs based on the search input
    setFilteredJobs(
      jobs.filter((job: any) => {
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

    // Update the state with filtered jobs
  };

  const handleSearch = () => {
    setJobs(filteredJobs);
  };

  return (
    <div className="min-h-screen flex flex-col items-center  w-6/12  ">
      <select
        className="p-2 border border-gray-300 rounded focus:outline-none w-full"
        onChange={handleProvinceSelect}
      >
        {provinces.map((item: any, index) => (
          <option key={item.id} value={item.id}>
            {item.province}
          </option>
        ))}
      </select>

      <select
        className="p-2 border border-gray-300 rounded focus:outline-none w-full"
        onChange={handleContractSelect}
      >
        {contractType.map((item: any, index) => (
          <option key={item.id} value={item.id}>
            {item.contract}
          </option>
        ))}
      </select>

      <select
        className="p-2 border border-gray-300 rounded focus:outline-none w-full"
        onChange={handleLocationSelect}
      >
        {locationType.map((item: any, index) => (
          <option key={item.id} value={item.id}>
            {item.location}
          </option>
        ))}
      </select>

      <select
        className="p-2 border border-gray-300 rounded focus:outline-none w-full"
        onChange={handleSalarySelect}
      >
        {salaries.map((item: any) => (
          <option key={item.id} value={item.id}>
            {item.salary}
          </option>
        ))}
      </select>

      <div className="flex items-center">
        <input
          type="text"
          placeholder="Search..."
          className="p-2 border border-gray-300  mr-2 rounded focus:outline-none"
          onChange={handleSearchChange}
        />
        <div className="my-4 w-max items-center ">
          <select
            id="jobCategory"
            name="jobCategory"
            className="p-2 border border-gray-300 rounded focus:outline-none w-full"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            {jobCategories.map((category: any, index) => (
              <option key={index} value={category.id} className="">
                {category.jobCategory}
              </option>
            ))}
          </select>
        </div>

        <button
          className="p-2 bg-blue-700 text-white  rounded focus:outline-none"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      <div className="">
        {jobs.map((job: any) => (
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
