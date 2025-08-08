import { recentSectionPosts } from "@/constants";
import Link from "next/link";
import React from "react";

const RecentSection = () => {
  return (
    <div className="mb-10 w-full border border-gray-500 rounded-2xl px-5 py-7">
      <h1 className="asideSectionHeading mb-10">Recent Posts</h1>

      {recentSectionPosts.map((item) => (
        <div key={item.id} className="text-sm mb-5">
          <Link href={item.href}>
            <h2 className="hover:text-purple-400 duration-200">{item.title}</h2>
          </Link>
          <p className="text-xs text-gray-400">{item.datePosted}</p>
        </div>
      ))}
    </div>
  );
};

export default RecentSection;
