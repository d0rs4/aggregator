"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Job } from "@/app/types/jobDetailsTypes/type";

export default function Job() {
  const params = useParams();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/jobDetail/${params.id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        setSelectedJob(data.job);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching job details:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="my-4">Loading...</div>;
  }

  return (
    <div className="left-0 w-6/12  max-[768px]:hidden">
      <div className="fixed w-4/12">
        <div className="h-max border rounded p-4 m-4">
          <div className="text-2xl font-medium text-neutral-700 mb-4">
            {selectedJob?.jobTitle}
          </div>
          <div className="text-sm text-neutral-700 mb-2">
            {selectedJob?.companyName}
          </div>
          {/*<div className="text-sm text-neutral-700">{selectedJob.location}</div>*/}
          <div className="px-6 my-6 py-2 w-max text-center rounded focus:outline-none bg-blue-700 text-white ">
            <a target="_blank" href={selectedJob?.link}>
              ارسال رزومه
            </a>
          </div>
          <div className="text-sm text-neutral-500 leading-6 ">
            {selectedJob?.description}
          </div>
        </div>
      </div>
    </div>
  );
}
