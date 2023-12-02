import React from "react";
import Link from "next/link";
import Image from "next/image";

const Logo = () => {
  return (
    <>
      <Link href="/">
        <Image
          src="/images/logo-aggregator.jpeg"
          alt="Logo"
          width="150"
          height="50"
          className="relative"
        />
      </Link>
    </>
  );
};

export default Logo;
