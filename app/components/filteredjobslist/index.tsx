"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FormEvent } from "@/app/types/type";
import { signIn } from "next-auth/react";

// @ts-ignore
const FilteredJobsList = () => {
  const params = useParams();
  const [jobs, setJobs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const jobCategories = [
    "وب،‌ برنامه‌نویسی و نرم‌افزار",
    "Web Design",
    "Marketing",
    "Data Science",
    "Sales",
    "Customer Service",
  ];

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

      setJobs(data.jobs);
      console.log(data);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center  w-6/12  ">
      <div className="">
        {jobs.map((job: any) => (
          <div
            key={job.id}
            className={`border p-4 rounded m-4 ${
              job.id === params.id ? "border-blue-700" : "border"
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

export default FilteredJobsList;
