"use client";
import { useSelector } from "react-redux";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function SidebarTriggerWrapper() {
  const { isAuthenticated } = useSelector((state: any) => state.user);
  if (!isAuthenticated) {
    return <></>;
  }
  return <SidebarTrigger />;
}
