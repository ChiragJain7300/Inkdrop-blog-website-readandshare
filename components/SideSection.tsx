import React from "react";
import SearchSection from "./SideSection/SearchSection";
import CategorySection from "./SideSection/CategorySection";
import RecentSection from "./SideSection/RecentSection";

const SideSection = () => {
  return (
    <aside className="w-full p-4 sm:p-8 lg:p-0 lg:max-w-64 text-white">
      <div>
        <SearchSection />
        <CategorySection />
        <RecentSection />
      </div>
    </aside>
  );
};

export default SideSection;
