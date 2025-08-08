import React from "react";
import FeaturedPost from "./SideSection/FeaturedPost";
import LatestArticles from "./SideSection/LatestArticles";

const ArticleSection = () => {
  return (
    <aside className="flex-1 px-4 sm:px-8">
      <FeaturedPost />
      <LatestArticles />
    </aside>
  );
};

export default ArticleSection;
