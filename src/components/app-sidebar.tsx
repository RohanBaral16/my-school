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
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { menuData, MenuItem } from "@/lib/sidebar-data";
import { Underdog } from "next/font/google";

export function AppSidebar() {
  // Recursive renderer
  const RenderMenuItem = ({ item }: { item: MenuItem }) => {
    const hasChildren = item.children && item.children.length > 0;
    const [open, setOpen] = useState(false);

    // 🔹 If item has children → make collapsible
    if (hasChildren) {
      return (
        <SidebarMenuItem>
          <Collapsible open={open} onOpenChange={setOpen}>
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
                    open ? "rotate-180" : ""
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
      );
    }

    // 🔹 Leaf node (normal link)
    return (
      <SidebarMenuItem>
        <SidebarMenuSubButton asChild>
          <Link
            href={item.href ?? "#"}
            className="flex items-center gap-2 w-full"
          >
            {item.icon && (
              <span className="material-symbols-outlined">{item.icon}</span>
            )}
            <span>{item.title}</span>
          </Link>
        </SidebarMenuSubButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-gray-400">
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
