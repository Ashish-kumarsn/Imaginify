"use client";

import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { navLinks } from "@/constants";
import { SignedIn, SignedOut, UserButton, SignInButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const MobileNav = () => {
  const pathname = usePathname();

  return (
    <header className="header flex items-center justify-between px-4 py-3 bg-white border-b border-orange-200 fixed top-0 w-full z-50 lg:hidden shadow-sm">
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/assets/images/logo-text.svg"
          alt="Imaginify Logo"
          width={180}
          height={28}
          priority
        />
      </Link>

      <nav className="flex items-center gap-4">
        <SignedIn>
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                userButtonAvatarBox: "border-2 border-orange-400",
                userButtonAvatarImage: "rounded-full",
              },
            }}
          />

          <Sheet>
            <SheetTrigger asChild>
              <button
                aria-label="Open Menu"
                className="p-2 rounded-md hover:bg-orange-100 transition"
              >
                <Image
                  src="/assets/icons/menu.svg"
                  alt="menu"
                  width={28}
                  height={28}
                  className="filter-orange-icon"
                />
              </button>
            </SheetTrigger>

            <SheetContent className="sheet-content sm:w-64 bg-white border-l border-orange-200 shadow-lg p-6">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

              <Image
                src="/assets/images/logo-text.svg"
                alt="Imaginify Logo"
                width={152}
                height={23}
                className="mb-6"
                priority
              />

              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  const isActive = pathname === link.route;

                  return (
                    <li key={link.route}>
                      <Link
                        href={link.route}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition
                          ${isActive
                            ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md"
                            : "text-orange-700 hover:bg-orange-100 hover:text-orange-900"
                          }
                        `}
                      >
                        <Image
                          src={link.icon}
                          alt={`${link.label} icon`}
                          width={24}
                          height={24}
                          className={`${isActive ? "brightness-110" : "brightness-75"}`}
                        />
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </SheetContent>
          </Sheet>
        </SignedIn>

        <SignedOut>
          <SignInButton mode="modal">
            <Button className="button bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white hover:brightness-110 transition rounded-full px-6 py-2 font-semibold">
              Login
            </Button>
          </SignInButton>
        </SignedOut>
      </nav>
    </header>
  );
};

export default MobileNav;
