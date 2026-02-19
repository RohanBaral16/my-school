import Link from "next/link";
import { menuData, MenuItem } from "@/lib/sidebar-data";

// Recursive component to handle nesting
const NavGroup = ({ item }: { item: MenuItem }) => {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li>
      {hasChildren ? (
        <details>
          <summary>
            {item.icon && (
              <span className="material-symbols-outlined">
                {item.icon}
              </span>
            )}
            {item.title}
          </summary>

          <ul>
            {item.children!.map((child: MenuItem, index) => (
              <NavGroup key={index} item={child} />
            ))}
          </ul>
        </details>
      ) : (
        <Link href={item.href || "#"}>
          {item.icon && (
            <span className="material-symbols-outlined">
              {item.icon}
            </span>
          )}
          {item.title}
        </Link>
      )}
    </li>
  );
};

export default function Sidebar() {
  return (
    <div className="h-full border-r border-base-300 bg-base-200">
      <ul className="menu w-64 p-4 gap-1">
        {menuData.map((item, index) => (
          <NavGroup key={index} item={item} />
        ))}
      </ul>
    </div>
  );
}
