import { User } from "lucide-react";

type articleType = {
  id: string;
  postImg: string;
  title: string;
  tag: string;
  desc: string;
  author: string;
  datePosted: string;
  readTime: string;
};
const ArticleCard = ({
  id,
  postImg,
  title,
  tag,
  desc,
  author,
  datePosted,
  readTime,
}: articleType) => {
  return (
    <div
      key={id}
      className="flex flex-col w-full border border-gray-700 rounded-2xl py-7 justify-start gap-5 cursor-pointer hover:ring-2 hover:ring-purple-900 duration-300 transition-all hover:drop-shadow-[0_0_15px_rgba(168,85,247,0.7)]"
    >
      <div>
        <img
          src={postImg || "/default-featured-image.png"}
          alt={postImg || "/default-featured-image.png"}
          className="w-full h-56"
        />
      </div>
      <div className="px-5 pt-5 text-white space-y-5">
        <p className="font-bold bg-pink-500 inline-block px-3 py-0.5 rounded-full text-xs">
          {tag}
        </p>
        <h1 className="text-xl font-bold">{title}</h1>
        <h2 className="text-sm text-white/50">{desc}</h2>
        <div className="text-xs text-white/50 flex items-center justify-between">
          <span className="flex gap-2 items-center">
            <User className="text-purple-500 w-5 h-5" />
            <p className="text-white/90">{author}</p>
          </span>
          <span>{datePosted}</span>
          <span>{readTime} minutes read</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
