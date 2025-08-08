import { articleList } from "@/constants";
import ArticleCard from "./ArticleCard";

const LatestArticles = () => {
  return (
    <div>
      <h1 className="text-3xl tracking-wide mb-10text-2xl font-bold  mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
        Latest Articles
      </h1>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        {articleList.map((item) => (
          <ArticleCard {...item} />
        ))}
      </div>
    </div>
  );
};

export default LatestArticles;
