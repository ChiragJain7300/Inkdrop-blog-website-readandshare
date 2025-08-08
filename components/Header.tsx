"use client";

import { navLinks } from "@/constants";
import { LogOut, MenuIcon, Settings, UserCircle, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import NavListItems from "./NavListItems";
import { DropdownMenu } from "./DropDownMenu";

const Header = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  return (
    <header className="w-full bg-gray-800 border border-gray-500">
      <div className="max-w-7xl mx-auto w-full p-5 md:px-0 flex items-center justify-between relative z-10">
        {/* logo */}
        <div>
          <h1 className="tracking-widest text-4xl font-extrabold uppercase bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            inkdrop
          </h1>
        </div>
        {/* nav links */}

        <ul className="lg:flex gap-8 hidden">
          {navLinks.map((item) => (
            <NavListItems
              key={`${item.title}-${item.href}`}
              title={item.title}
              href={item.href}
              itemKey={`${item.title}-${item.href}`}
            />
          ))}
        </ul>

        {showMenu && <DropdownMenu isOpen={showMenu} />}

        <div className="flex gap-2 items-center">
          <div
            className="lg:hidden cursor-pointer border border-transparent hover:border-amber-100 duration-200"
            onClick={() => setShowMenu((prev) => !prev)}
          >
            {showMenu ? <X size={32} /> : <MenuIcon size={32} />}
          </div>
          {session?.user ? (
            <>
              <div
                className="bg-amber-100 text-gray-900 w-12 h-12 flex  justify-center rounded-full border-3 border-red-600 text-lg relative cursor-pointer items-center"
                onClick={() => setShowProfileDialog((prev) => !prev)}
              >
                {session?.user?.username![0]}
                {showProfileDialog && (
                  <div className="text-white w-52 pt-5 rounded-lg bg-gray-800 absolute top-12 right-0 border border-gray-500 text-left pb-1">
                    {/* identity section */}
                    <div className="px-5 mb-2">
                      <p className="text-sm text-white">
                        {session?.user?.username}
                      </p>
                      <p className="text-xs text-white/70">
                        {session?.user?.email}
                      </p>
                    </div>
                    <hr className="hr-seperator" />
                    <ul className="mb-3 *:text-lg">
                      <Link href={"/profile"}>
                        <li className="hover:text-amber-300 hover:bg-gray-700 cursor-pointer transition text-left flex items-center gap-1 px-5 py-1.5">
                          <UserCircle className="mr-2 h-4 w-4 text-purple-400" />
                          Profile
                        </li>
                      </Link>
                      <Link href={"/profile"}>
                        <li className="hover:text-amber-300 cursor-pointer transition text-left flex items-center gap-1 hover:bg-gray-700 px-5 py-1.5">
                          <Settings className="mr-2 h-4 w-4 text-cyan-400" />
                          Settings
                        </li>
                      </Link>
                    </ul>

                    <hr className="hr-seperator" />
                    <button
                      onClick={() => signOut()}
                      className="hover:text-red-600 cursor-pointer transition flex items-center gap-1 px-5 hover:bg-gray-700 w-full py-1.5"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <p className="text-lg text-red-600 capitalize">log out</p>
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => router.push("/register")}
                className="py-2 w-32 rounded-full border-3 bg-amber-100 text-sm tracking-wider text-black uppercase font-bold cursor-pointer hover:border-red-600 duration-200 shadow-2xl"
              >
                Register
              </button>
              <button
                onClick={() => router.push("/sign-in")}
                className="py-2 w-28 rounded-full border-3 bg-transparent  hover:bg-amber-100 text-sm tracking-wider hover:text-black uppercase font-bold cursor-pointer hover:border-red-600 duration-200 shadow-2xl"
              >
                Log in
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
