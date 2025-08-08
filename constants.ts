// Predefined values

export const navLinks = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Articles",
    href: "/article",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export const categories = [
  {
    id: "1",
    title: "technology",
    numberOfArticle: 12,
  },
  {
    id: "2",
    title: "design",
    numberOfArticle: 5,
  },
  {
    id: "3",
    title: "react",
    numberOfArticle: 15,
  },
  {
    id: "4",
    title: "typescript",
    numberOfArticle: 6,
  },
  {
    id: "5",
    title: "performance",
    numberOfArticle: 4,
  },
  {
    id: "6",
    title: "CSS",
    numberOfArticle: 9,
  },
];

export const categoryColors: { [key: number]: { code: string } } = {
  0: {
    code: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  },
  1: {
    code: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  },
  2: {
    code: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  },
  3: {
    code: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  },
  4: {
    code: "bg-green-500/20 text-green-300 border-green-500/30",
  },
  5: {
    code: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  },
};

export const recentSectionPosts = [
  {
    id: "1",
    title: "Getting Started with Next.js 14",
    href: "#",
    datePosted: "14-03-2024",
  },
  {
    id: "2",
    title: "Modern CSS Techniques",
    href: "#",
    datePosted: "11-03-2024",
  },
  {
    id: "3",
    title: "JavaScript ES2024 Features",
    href: "#",
    datePosted: "08-03-2024",
  },
  {
    id: "4",
    title: "Web Accessibility Guidelines",
    href: "#",
    datePosted: "07-03-2024",
  },
];

export const articleList = [
  {
    id: "1",
    postImg: "",
    tag: "React",
    title: "Building Scalable React Applications",
    desc: "Learn best practices for creating maintainable and scalable React applications that grow with your",
    author: "Alex Rodriguez",
    datePosted: "March 12, 2024",
    readTime: "6",
  },
  {
    id: "2",
    postImg: "",
    tag: "Design",
    title: "The Art of Minimalist Design",
    desc: "Discover how less can be more in modern web design and user experience.",
    author: "Emma Thompson",
    datePosted: "March 10, 2024",
    readTime: "4",
  },
  {
    id: "3",
    postImg: "",
    tag: "Typescript",
    title: "TypeScript Best Practices for 2024",
    desc: "Essential TypeScript patterns and practices every developer should know.",
    author: "Michael Park",
    datePosted: "March 8, 2024",
    readTime: "7",
  },
  {
    id: "4",
    postImg: "",
    tag: "Performance",
    title: "Optimizing Web Performance",
    desc: "Techniques and tools to make your websites lightning fast and user-friendly.",
    author: "Lisa Wang",
    datePosted: "March 5, 2024",
    readTime: "5",
  },
  {
    id: "5",
    postImg: "",
    tag: "CSS",
    title: "CSS Grid vs Flexbox: When to Use What",
    desc: "A comprehensive guide to choosing the right layout method for your projects.",
    author: "David Kim",
    datePosted: "March 3, 2024",
    readTime: "6",
  },
  {
    id: "6",
    postImg: "",
    tag: "React",
    title: "Introduction to Server Components",
    desc: "Understanding React Server Components and their impact on modern web",
    author: "Rachel Green",
    datePosted: "March 1, 2024",
    readTime: "8",
  },
];
