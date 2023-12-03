"use client";
import React from "react";

// @ts-ignore
const JobDetail = ({ selectedJob }) => {
  return (
    <div>
      <div className="fixed h-max border rounded p-4 my-4 ml-4 w-6/12">
        {" "}
        testtttycvyvuvuvuolyv
        <div className="text-lg"> {selectedJob.jobTitle} </div>
        <div className="text-base text-[#2d2d2d]">
          {selectedJob.companyName}
        </div>
        <div className="text-base text-[#2d2d2d]"> {selectedJob.location} </div>
        <div className="px-6 w-max text-center py-3 rounded bg-green text-white hover:bg-green-dark focus:outline-none my-1 bg-green-500">
          <a target="_blank" href={selectedJob.link}>
            apply on employer site
          </a>
        </div>
        <div className="text-sm text-[#6f6f6f]  ">
          {selectedJob.description}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
