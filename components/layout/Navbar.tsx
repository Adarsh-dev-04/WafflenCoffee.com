import Image from "next/image";
import React from "react";

const NavLinks = [
  {
    link: "Our Story",
    href: "/",
  },
  {
    link: "Menu",
    href: "/",
  },
  {
    link: "Contact",
    href: "/",
  },
  {
    link: "Socials",
    href: "/",
  },
  {
    link: "Blogs",
    href: "/",
  },
  {
    link: "Reviews",
    href: "/",
  },
];

function Navbar() {
  return (
    <div className="fixed top-14 z-999 w-full">
      <div className="flex mx-22 items-center justify-center bg-[#F39406] text-[#401704] text-xl py-3 px-15 rounded-full font-fami-grotesk font-bold h-14 border-[3] border-[#401704]">
        <ul className="flex items-center justify-evenly w-4/10">
          {NavLinks.slice(0, 3).map((nav) => (
            <li key={nav.link}>
              <a href={nav.href}>{nav.link}</a>
            </li>
          ))}
        </ul>
        <div>
          <Image
            src="/assets/logo/WafflenCoffeeLogo.png"
            alt="Logo"
            width={160}
            height={150}
            className="aspect-auto w-32"
          />
        </div>
        <ul className="flex items-center justify-evenly w-4/10">
          {NavLinks.slice(3, NavLinks.length).map((nav) => (
            <li key={nav.link}>
              <a href={nav.href}>{nav.link}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
