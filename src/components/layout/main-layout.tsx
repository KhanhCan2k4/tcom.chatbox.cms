import React from "react";
import SidebarLeft from "../../views/sidebar-left";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen w-full">
      <div
        className="w-1/6 flex flex-col justify-between items-center 
                      bg-gray-100 dark:bg-gray-900 
                      text-gray-800 dark:text-gray-100 
                      shadow-md border-r border-gray-200 dark:border-gray-700"
      >
        <SidebarLeft />
      </div>

      <div
        className="flex-1 overflow-y-auto 
                      bg-white dark:bg-gray-800 
                      text-gray-900 dark:text-gray-100 
                      transition-colors duration-300 py-6 px-4"
      >
        {children}
      </div>
    </div>
  );
}
