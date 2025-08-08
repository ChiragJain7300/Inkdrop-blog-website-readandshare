import React from "react";
import { navLinks } from "@/constants";
import NavListItems from "./NavListItems";

type Props = {
  isOpen: boolean;
};

export const DropdownMenu = ({ isOpen }: Props) => {
  return (
    <div
      className={`absolute left-0 top-full w-full bg-gray-800 text-white border border-gray-400 z-20 overflow-hidden transition-all duration-300 ease-out ${
        isOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <ul className="flex flex-col gap-4 p-4">
        {navLinks.map((item) => (
          <NavListItems
            key={`${item.title}-${item.href}`}
            title={item.title}
            href={item.href}
            itemKey={`${item.title}-${item.href}`}
          />
        ))}
      </ul>
    </div>
  );
};
