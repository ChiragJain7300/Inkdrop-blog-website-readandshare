import Link from "next/link";
type NavLink = {
  title: string;
  href: string;
  itemKey?: string;
};
const NavListItems = ({ title,
  href,
  itemKey, }: NavLink) => {
  return (
    <li key={itemKey} className="group relative text-lg font-semibold text-white">
      <Link href={href} className="relative inline-block">
        {title}
        <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
      </Link>
    </li>
  );
};

export default NavListItems;
