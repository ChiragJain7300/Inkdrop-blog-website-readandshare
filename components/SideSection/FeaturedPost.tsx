import { Calendar, Timer, User } from "lucide-react";

const FeaturedPost = () => {
  return (
    <div className="w-full bg-gray-800 h-[450px] rounded-2xl py-8  backdrop-blur-sm shadow-2xl mb-10">
      <div className="relative w-full h-full bg-gradient-to-r from-purple-900 via-blue-900 to-cyan-900 p-8 flex flex-col">
        <img
          src={"/default-featured-image.png"}
          alt={"/default-featured-image.png"}
          className="absolute left-0 top-0 w-full h-full opacity-30"
        />
        {/* tag */}
        <div className="mt-auto">
          <div className="inline-block py-1 px-3 text-xs font-extrabold bg-purple-600 rounded-full text-center mb-5">
            Technology
          </div>

          {/* title */}
          <h1 className="text-white font-bold text-4xl mb-5">
            The Future of Web Development: Trends to Watch in 2024
          </h1>

          {/* short description */}
          <h3 className="mb-5 text-white/80 text-xl">
            Exploring the latest technologies and methodologies shaping the
            future of web development.
          </h3>

          {/* Post Details  */}
          <div className="flex gap-5">
            <span className="flex items-center gap-2">
              <User className="text-purple-500 w-5 h-5" />
              <p>Sarah Chen</p>
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="text-teal-500 w-5 h-5" />
              <p>March 15, 2024</p>
            </span>
            <span className="flex items-center gap-2">
              <Timer className="text-red-500 w-5 h-5" />
              <p>8 min read</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedPost;
