import { SearchCheck } from "lucide-react";
import React from "react";

const SearchSection = () => {
  return (
    <div className="mb-10 w-full border border-gray-500 rounded-2xl px-5 py-7">
      <h1 className="asideSectionHeading">Search</h1>

      <div>
        <form action="">
          <div className="w-full relative">
            <SearchCheck
              size={18}
              className="text-gray-400 absolute top-3 left-3"
            />
            <input
              type="text"
              className="w-full p-2 px-10 text-gray-300 rounded-lg border border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:shadow-[0_0_14px_rgba(168,85,247,0.6)]"
              placeholder="Search articles..."
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchSection;
