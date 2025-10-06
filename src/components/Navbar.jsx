import Image from "next/image";
import Link from "next/link";
import React from "react";
import Themetoggle from "./Themetoggle";
import AuthLinks from "./AuthLinks";

const Navbar = () => {
  return (
    <div className="flex flex-row justify-between items-center mt-6 mb-6">
      <div className="social flex flex-row gap-4">
        <Image src="/facebook.png" width={24} height={24} alt="Social Icon" />
        <Image src="/instagram.png" width={24} height={24} alt="Social Icon" />
        <Image src="/youtube.png" width={24} height={24} alt="Social Icon" />
        <Image src="/tiktok.png" width={24} height={24} alt="Social Icon" />
      </div>
      <div className="text-3xl font-medium">Blogs</div>
      <div className="links flex flex-row gap-4">
        <Themetoggle />
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <AuthLinks />
      </div>
    </div>
  );
};

export default Navbar;
