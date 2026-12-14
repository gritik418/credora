"use client";

import { Home, Settings, Sparkles, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarItem {
  id: string;
  href: string;
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const PostsSidebar = () => {
  const pathname = usePathname();

  const sidebarItems: SidebarItem[] = [
    {
      id: "home",
      href: "/posts",
      name: "Home",
      icon: Home,
    },
    {
      id: "discover",
      href: "/posts/discover",
      name: "Discover",
      icon: Sparkles,
    },
    {
      id: "network",
      href: "/posts/network",
      name: "Network",
      icon: Users,
    },
  ];

  console.log(pathname);

  return (
    <aside className="hidden w-57.5 shrink-0 border-r border-post-border px-4 py-6 lg:block">
      <div className="sticky top-23">
        <div className="mb-6 px-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-(--post-text-faint)">
            Workspace
          </p>
        </div>

        <nav className="space-y-3 flex flex-col">
          {sidebarItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-xs font-medium text-post-text ${item.href === pathname && "bg-[rgba(99,102,241,0.10)]"}`}
            >
              <item.icon size={16} className="text-post-primary-light" />
              {item.name}
              {pathname === item.href ? (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-post-primary-light" />
              ) : null}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default PostsSidebar;
