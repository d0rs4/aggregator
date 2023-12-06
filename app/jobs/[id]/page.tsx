"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function Job() {
  const params = useParams();
  const [selectedJob, setSelectedJob] = useState([] as any);

  useEffect(() => {
    fetch(`/api/jobDetail/${params.id}`)
      .then((res) => res.json())
      .then((data) => setSelectedJob(data.job));
  }, []);
  return (
    <div className="  bg-blue-500  left-0  w-6/12">
      <div className="fixed">
        <div className="h-max border rounded p-4 my-4 ml-4 w-6/12">
          <div className="text-lg"> {selectedJob.jobTitle} </div>
          <div className="text-base text-[#2d2d2d]">
            {selectedJob.companyName}
          </div>
          <div className="text-base text-[#2d2d2d]">
            {selectedJob.location}{" "}
          </div>
          <div className="px-6 w-max text-center py-3 rounded bg-green text-white hover:bg-green-dark focus:outline-none my-1 bg-green-500">
            <a target="_blank" href={selectedJob.link}>
              apply on employer site
            </a>
          </div>
          <div className="text-sm text-[#6f6f6f]">
            {selectedJob.description}
          </div>
        </div>
      </div>
    </div>
  );
}
