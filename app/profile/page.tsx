"use client";

import { useSession } from "next-auth/react";
import { User } from "@/app/types/usersType/type";

export default function Profile() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div>loading...</div>;
  }

  const user = session?.user as User | undefined;

  return (
    <>
      <div className="bg-white min-h-screen  flex-col items-center  flex h-full w-8/12 m-auto">
        <div className="mt-6 text-center">
          <div className="text-4xl">
            {user?.firstname ?? "Not logged in"} {user?.lastname ?? ""}
          </div>

          <div>
            <div className="text-sm mt-6">{user?.email ?? "Not logged in"}</div>
          </div>
        </div>
      </div>
    </>
  );
}
