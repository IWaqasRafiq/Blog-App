"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import AuthLinks from "./AuthLinks";
import CloseIcone from "../../public/closeIcon.png";
import MenuIcone from "../../public/menuIcon.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-row justify-between items-center mt-6 mb-6">
      <div className="social md:flex flex-row gap-4 hidden ">
        <Image src="/facebook.png" width={24} height={24} alt="Social Icon" />
        <Image src="/instagram.png" width={24} height={24} alt="Social Icon" />
        <Image src="/youtube.png" width={24} height={24} alt="Social Icon" />
        <Image src="/tiktok.png" width={24} height={24} alt="Social Icon" />
      </div>
      <div className="md:text-3xl font-medium text-xl">Blogs</div>
      <div className="block md:hidden text-[var(--textColor)] cursor-pointer">
        <Image
          key={isMenuOpen ? "close" : "menu"}
          width={24}
          height={24}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          src={isMenuOpen ? CloseIcone : MenuIcone}
          alt={isMenuOpen ? "Close menu" : "Open menu"}
          className="cursor-pointer"
        />

        <div
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } flex-col md:flex md:flex-row items-center gap-3 
            absolute right-10 top-16 bg-transparent rounded-xl shadow-md p-6 z-30`}
        >
          <a href="/" className="text-[var(--textColor)] hover:opacity-80">
            Home
          </a>
          <a href="/about" className="text-[var(--textColor)] hover:opacity-80">
            About
          </a>
          <a
            href="/contact"
            className="text-[var(--textColor)] hover:opacity-80"
          >
            Contact
          </a>
          <a href="#" className="text-[var(--textColor)] hover:opacity-80">
            <AuthLinks />
          </a>
        </div>
      </div>
      <div className="links flex-row gap-4 sm:gap-2 hidden md:flex">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <AuthLinks />
      </div>
    </div>
  );
};

export default Navbar;
