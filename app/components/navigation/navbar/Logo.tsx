import React from "react";
import Link from "next/link";
import Image from "next/image";

const Logo = () => {
  return (
    <>
      <Link href="/">
        <Image
          src="/images/logo.png"
          alt="Logo"
          width="100"
          height="25"
          className="relative"
        />
      </Link>
    </>
  );
};

export default Logo;
