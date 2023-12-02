"use client";

import { useSession } from "next-auth/react";

export default function Profile() {
  const { data: session } = useSession();
  const user = session?.user as any;
  console.log(user);

  return (
    <>
      <div className="bg-white min-h-screen flex flex-col items-center ">
        <div className=" bg-green-300 ">
          <div className="mt-6">
            <div className="text-4xl">
              {user && user?.firstname ? user?.firstname : "not logged in"}{" "}
              {user && user?.lastname ? user?.lastname : "not logged in"}
            </div>

            <div>
              <div className="text-sm mt-6">
                {user && user?.email ? user?.email : "not logged in"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
