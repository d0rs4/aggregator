"use client";
import { useState } from "react";
import { ChangeEvent, FormEvent } from "@/app/types/type";
import { signIn } from "next-auth/react";
import { useSearchParams, useRouter } from "next/navigation";

export default function SigningPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/profile";
  console.log(callbackUrl);
  const [userInfoLogin, setUserInfoLogin] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const handleChange = (e: ChangeEvent) => {
    const { name, value } = e.currentTarget;
    setUserInfoLogin({ ...userInfoLogin, [name]: value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const res = await signIn("credentials", {
      redirect: false,
      email: userInfoLogin.email,
      password: userInfoLogin.password,
      callbackUrl,
    });

    console.log(res);
    if (!res?.error) {
      router.push(callbackUrl);
    } else {
      setError("invalid email or password");
    }
  };

  return (
    <>
      <div>Signing Page</div>
      <form onSubmit={handleSubmit}>
        <div className="bg-grey-lighter min-h-screen flex flex-col">
          <div className="container max-w-sm mx-auto flex-1 flex flex-col items-center justify-center px-2">
            <div className="bg-white px-6 py-8 rounded shadow-md text-black w-full">
              <h1 className="mb-8 text-2xl text-center">ورود</h1>
              <input
                type="text"
                className="block border border-grey-light w-full p-3 rounded mb-4"
                name="email"
                value={userInfoLogin.email}
                onChange={handleChange}
                placeholder="Email"
              />

              <input
                type="password"
                className="block border border-grey-light w-full p-3 rounded mb-4"
                name="password"
                value={userInfoLogin.password}
                onChange={handleChange}
                placeholder="Password"
              />

              <button
                type="submit"
                className="w-full text-center py-3 rounded bg-green text-white hover:bg-green-dark focus:outline-none my-1 bg-green-700 "
              >
                وارد شوید
              </button>
            </div>
          </div>
        </div>

        <a
          role="button"
          className="btn btn-primary bg-blue-500 hover:bg-blue-700"
          onClick={() => signIn("google", { callbackUrl })}
        >
          Login with google
        </a>
      </form>
      {error && <div className="text-red-500">{error}</div>}
    </>
  );
}
