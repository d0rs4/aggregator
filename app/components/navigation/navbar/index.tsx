"use client";
import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { signOut, useSession } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const user = session?.user;
  return (
    <>
      <div className="w-full h-20 bg-white sticky top-0 border-b border-[#e4e2e0] ">
        <div className="container mx-auto px-4 h-full">
          <div className="flex justify-between items-center h-full">
            <ul className="hidden md:flex gap-x-6 text-[#2d2d2d]">
              <li>
                <Link href="/profile">
                  <p>حساب کاربری</p>
                </Link>
              </li>
              <li>
                <Link href="/jobs">
                  <p>فرصت‌های شغلی</p>
                </Link>
              </li>
              {user ? (
                <button onClick={() => signOut()}>خروج</button>
              ) : (
                <li>
                  <Link href="/signup">
                    <p>ثبت‌‌نام</p>
                  </Link>
                </li>
              )}
            </ul>
            <Logo />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
