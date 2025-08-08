import { categories, categoryColors } from "@/constants";
import { TagIcon } from "lucide-react";
import React from "react";

const CategorySection = () => {
  return (
    <div className="mb-10 w-full border border-gray-500 rounded-2xl px-5 py-7">
      <h1 className="asideSectionHeading mb-10">Categories</h1>

      <div className="text-lg">
        {categories.map((category, index) => (
          <div
            key={category.id}
            className="mb-3 w-full flex items-center group hover:cursor-pointer "
          >
            <TagIcon
              size={16}
              className="me-3 group-hover:text-purple-500 duration-200"
            />
            <span className="flex-1 text-gray-400 capitalize group-hover:text-white duration-200">
              {category.title}
            </span>
            <span
              className={`${categoryColors[index].code} px-3 py-1 rounded-2xl text-sm flex items-center justify-center`}
            >
              {category.numberOfArticle}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
