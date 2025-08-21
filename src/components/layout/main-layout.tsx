import React from "react";
import SidebarLeft from "../../views/sidebar-left";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen w-full bg-white dark:bg-gray-900">
      <div className="w-1/6 flex flex-col justify-between items-center">
        <SidebarLeft />
      </div>

      <div className="flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}
