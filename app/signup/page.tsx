"use client";
import { useState } from "react";
import { ChangeEvent, FormEvent } from "@/app/types/type";
import { signIn } from "next-auth/react";
export default function SignupPage() {
  const [userInfo, setUserInfo] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const handleChange = (e: ChangeEvent) => {
    const { name, value } = e.currentTarget;
    setUserInfo({ ...userInfo, [name]: value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify(userInfo),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (res.ok) {
        const data = await res.json();
        console.log(data);
      }

      if (!res.ok) {
        setError((await res.json()).message);
        return;
      }
      await signIn(undefined, { callbackUrl: "/" });
    } catch (error: any) {
      setError(error);
    }
  };

  return (
    <>
      <div>Signup Page</div>
      <form onSubmit={handleSubmit}>
        <div className="bg-grey-lighter min-h-screen flex flex-col">
          <div className="container max-w-sm mx-auto flex-1 flex flex-col items-center justify-center px-2">
            <div className="bg-white px-6 py-8 rounded shadow-md text-black w-full">
              <h1 className="mb-8 text-2xl text-center"> ثبت نام </h1>
              <input
                type="text"
                className="block border border-grey-light w-full p-3 rounded mb-4"
                name="firstname"
                value={userInfo.firstname}
                onChange={handleChange}
                placeholder="نام"
              />
              <input
                type="text"
                className="block border border-grey-light w-full p-3 rounded mb-4"
                name="lastname"
                value={userInfo.lastname}
                onChange={handleChange}
                placeholder="نام‌ خانوادگی"
              />

              <input
                type="text"
                className="block border border-grey-light w-full p-3 rounded mb-4"
                name="email"
                value={userInfo.email}
                onChange={handleChange}
                placeholder="آدرس ایمیل"
              />

              <input
                type="password"
                className="block border border-grey-light w-full p-3 rounded mb-4"
                name="password"
                value={userInfo.password}
                onChange={handleChange}
                placeholder="رمز عبور"
              />

              <button
                type="submit"
                className="w-full text-center py-3 rounded bg-green text-white hover:bg-green-dark focus:outline-none my-1 bg-green-500 "
              >
                ثبت نام
              </button>
            </div>

            <div className="text-grey-dark mt-6">
              حساب کاربری دارید؟ &nbsp;
              <a
                className="no-underline border-b border-blue text-blue"
                href="../api/auth/signin/credentials/"
              >
                ورود
              </a>
            </div>
          </div>
        </div>
      </form>
      {error && <div className="text-red-500">{error}</div>}
    </>
  );
}
