"use client";
import React from "react";

// @ts-ignore
const JobDetail = ({ selectedJob }) => {
  return (
    <div className="w-3/4">
      <div className="fixed h-max border rounded p-4 my-4 ml-4">
        {" "}
        testtttycvyvuvuvuolyv
        <div className="text-lg"> {selectedJob.jobTitle} </div>
        <div className="text-base text-[#2d2d2d]">
          {selectedJob.companyName}
        </div>
        <div className="text-base text-[#2d2d2d]"> {selectedJob.location} </div>
        <div className="text-sm text-[#6f6f6f]  ">
          {selectedJob.description}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
