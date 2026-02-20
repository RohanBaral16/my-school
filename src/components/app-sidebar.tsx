"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { menuData, MenuItem } from "@/lib/sidebar-data";
import { Underdog } from "next/font/google";
import { LinkToolTip } from "./link-tooltip";

import { useSelector } from "react-redux";

export function AppSidebar() {
  const { isAuthenticated, user } = useSelector((state: any) => state.user);
  // Recursive renderer
  const { state, setOpen } = useSidebar();

  const handleMenuIconClick = () => {
    // If the sidebar is currently collapsed, expand it!
    if (state === "collapsed") {
      setOpen(true);
    }
  };

  const RenderMenuItem = ({ item }: { item: MenuItem }) => {
    const hasChildren = item.children && item.children.length > 0;
    const [menuOpen, setMenuOpen] = useState(true);

    // 🔹 If item has children → make collapsible
    if (hasChildren) {
      return (
        <LinkToolTip description={item.description}>
          <SidebarMenuItem>
            <Collapsible
              open={menuOpen}
              onOpenChange={() => {
                setMenuOpen(!menuOpen);
                handleMenuIconClick();
              }}
            >
              {/* Parent Button */}
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="w-full flex items-center gap-2">
                  {item.icon && (
                    <span className="material-symbols-outlined text-base!">
                      {item.icon}
                    </span>
                  )}
                  <span className="flex-1">{item.title}</span>

                  {/* Arrow Indicator */}
                  <span
                    className={`material-symbols-outlined transition-transform ${
                      menuOpen ? "rotate-180" : ""
                    }`}
                  >
                    expand_more
                  </span>
                </SidebarMenuButton>
              </CollapsibleTrigger>

              {/* Children */}
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.children!.map((child) => (
                    <RenderMenuItem key={child.title} item={child} />
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
        </LinkToolTip>
      );
    }

    // 🔹 Leaf node (normal link)
    return (
      <LinkToolTip description={item.description}>
        <SidebarMenuItem>
          <SidebarMenuSubButton asChild>
            <Link
              href={item.href ?? "#"}
              className="flex items-center gap-2 w-full"
            >
              {item.icon && (
                <span className="material-symbols-outlined text-base!">
                  {item.icon}
                </span>
              )}
              <span>{item.title}</span>
            </Link>
          </SidebarMenuSubButton>
        </SidebarMenuItem>
      </LinkToolTip>
    );
  };

  if (!isAuthenticated) {
    return <></>;
  }

  return (
    <Sidebar
      collapsible="icon"
      variant="sidebar"
      className="border-none shadow-2xl"
    >
      <SidebarHeader />

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {menuData.map((item) => (
              <RenderMenuItem key={item.title} item={item} />
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}
