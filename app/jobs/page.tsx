"use client";

import React, { useEffect, useState } from "react";
import { Job } from "@/app/types/jobDetailsTypes/type";

export default function Jobs() {
  const [loading, setLoading] = useState<boolean>(true);
  const [firstJob, setFirstJob] = useState<Job | null>(null);
  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        setFirstJob(data.jobs[0]);
      });
  }, []);
  if (loading) {
    return <div>loading...</div>;
  }
  return (
    <div className="left-0 w-6/12  max-[768px]:hidden">
      <div className="fixed w-4/12">
        <div className="h-max border rounded p-4 m-4">
          <div className="text-2xl font-medium text-neutral-700 mb-4">
            {firstJob?.jobTitle}
          </div>
          <div className="text-sm text-neutral-700 mb-2">
            {firstJob?.companyName}
          </div>
          {/*<div className="text-sm text-neutral-700">{firstJob?.location}</div>*/}
          <div className="px-6 my-6 py-2 w-max text-center rounded focus:outline-none bg-blue-700 text-white ">
            <a target="_blank" href={firstJob?.link}>
              ارسال رزومه
            </a>
          </div>
          <div className="text-sm text-neutral-500 leading-6 ">
            {firstJob?.description}
          </div>
        </div>
      </div>
    </div>
  );
}
