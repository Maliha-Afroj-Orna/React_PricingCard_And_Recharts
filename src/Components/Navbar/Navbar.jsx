import React, { useState } from "react";
import Link from "./Link";
import { Menu, X } from "lucide-react";

const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = navigationData.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));

  return (
    <nav className="flex justify-between mx-10 my-8">
      <span onClick={() => setOpen(!open)} className="flex cursor-pointer">
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}

        <ul
          className={`md:hidden absolute duration-1000 ${open ? "top-16" : "-top-60"} bg-amber-200`}
        >
          {links}
        </ul>

        <h3 className="ml-4">My Navbar</h3>
      </span>

      <ul className="hidden md:flex">{links}</ul>

      {/* <ul className='flex gap-10'>
            {navigationData.map(route => <li><a href={route.path}>{route.name}</a></li>)}
        </ul> */}

      {/* <ul className='flex gap-10'>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/blog">Blog</a></li>
          </ul>   */}

      <button className="px-4 lg:mr-10 bg-amber-400 hover:bg-amber-200 py-2 rounded-2xl cursor-pointer">Sign In</button>
    </nav>
  );
};

export default Navbar;
