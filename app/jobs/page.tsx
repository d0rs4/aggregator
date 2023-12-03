"use client";
import { useEffect, useState } from "react";
import JobDetail from "@/app/components/jobdetail";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState([]);
  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data.jobs));
  }, []);

  return (
    <div className="container mx-auto px-4 h-full flex pb-4">
      <div className="min-h-screen flex flex-col items-center  w-6/12 ">
        <div className="">
          {jobs.map((job: any) => (
            <div key={job.id} className="border p-4 rounded my-4 ">
              <button
                onClick={() => setSelectedJob(job)}
                className=" text-right "
              >
                <div className="text-lg"> {job.jobTitle} </div>
                <div className="text-base text-[#2d2d2d]">
                  {job.companyName}
                </div>
                <div className="text-base text-[#2d2d2d]"> {job.location} </div>
                <div className="text-sm text-[#6f6f6f] line-clamp-3 ">
                  {job.description}
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <JobDetail selectedJob={selectedJob} />
    </div>
  );
}
