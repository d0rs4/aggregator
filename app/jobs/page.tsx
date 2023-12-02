"use client";
import { FormEvent } from "@/app/types/type";
import { signIn } from "next-auth/react";
import { useEffect, useState } from "react";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data.jobs));
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col items-center ">
      <div className=" bg-green-300 ">
        <div className="mt-6">test</div>
        <div className=" w-80 ">
          {jobs.map((job: any) => (
            <div key={job.id} className="border ">
              <div> {job.description} </div>
              <div> {job.jobTitle} </div>
              <div> {job.companyName} </div>
              <div> {job.location} </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
