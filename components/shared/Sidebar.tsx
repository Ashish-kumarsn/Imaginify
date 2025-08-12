"use client";

import { navLinks } from "@/constants";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="sidebar fixed top-0 left-0 h-screen w-72 bg-white border-r border-orange-300 p-6 flex flex-col justify-between shadow-lg">
      {/* Logo */}
      <Link href="/" className="sidebar-logo mb-8 flex items-center">
        <Image
          src="/assets/images/logo-text.svg"
          alt="Imaginify Logo"
          width={180}
          height={28}
          priority
        />
      </Link>

      {/* Scrollable nav container */}
      <nav className="flex flex-col flex-1 overflow-y-auto pr-2">
        <SignedIn>
          {/* Nav lists container */}
          <div className="flex flex-col gap-6">
            {/* First 6 links */}
            <ul className="sidebar-nav_elements flex flex-col gap-2">
              {navLinks.slice(0, 6).map((link) => {
                const isActive = link.route === pathname;

                return (
                  <li
                    key={link.route}
                    className={`sidebar-nav_element group flex items-center gap-3 rounded-lg px-4 py-3 font-semibold transition
                      ${
                        isActive
                          ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md"
                          : "text-orange-700 hover:bg-orange-100 hover:text-orange-900"
                      }
                    `}
                  >
                    <Link
                      href={link.route}
                      className="sidebar-link flex items-center gap-3 w-full"
                    >
                      <Image
                        src={link.icon}
                        alt={`${link.label} icon`}
                        width={24}
                        height={24}
                        className={`${
                          isActive
                            ? "brightness-125"
                            : "brightness-75 group-hover:brightness-110"
                        }`}
                      />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Remaining links */}
            <ul className="sidebar-nav_elements flex flex-col gap-2 mt-6 border-t border-orange-300 pt-6">
              {navLinks.slice(6).map((link) => {
                const isActive = link.route === pathname;

                return (
                  <li
                    key={link.route}
                    className={`sidebar-nav_element group flex items-center gap-3 rounded-lg px-4 py-3 font-semibold transition
                      ${
                        isActive
                          ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md"
                          : "text-orange-700 hover:bg-orange-100 hover:text-orange-900"
                      }
                    `}
                  >
                    <Link
                      href={link.route}
                      className="sidebar-link flex items-center gap-3 w-full"
                    >
                      <Image
                        src={link.icon}
                        alt={`${link.label} icon`}
                        width={24}
                        height={24}
                        className={`${
                          isActive
                            ? "brightness-125"
                            : "brightness-75 group-hover:brightness-110"
                        }`}
                      />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </SignedIn>

        <SignedOut>
          <Button
            asChild
            className="button bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white hover:brightness-110 transition rounded-full px-6 py-2 font-semibold mt-auto"
          >
            <Link href="/sign-in">Login</Link>
          </Button>
        </SignedOut>
      </nav>

      {/* UserButton fixed at bottom */}
      <div className="mt-6 border-t border-orange-300 pt-4">
        <SignedIn>
          <UserButton
            afterSignOutUrl="/"
            showName
            appearance={{
              elements: {
                userButtonAvatarBox: "border-2 border-orange-500",
                userButtonAvatarImage: "rounded-full",
                userButtonName: "text-orange-700 font-semibold",
              },
            }}
          />
        </SignedIn>
      </div>
    </aside>
  );
};

export default Sidebar;
