import React, { useState } from "react";
import { motion } from "framer-motion";
import SidebarLeft from "../../views/sidebar-left";
import Icons from "../../constants/icons";
import SidebarCollapsed from "../../views/sidebar-collapsed";
import URLS from "../../constants/urls";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);

  const dataMenu = [
    { name: "Home", icon: <Icons.IoGrid size={20} />, href: URLS.HOME },
    {
      name: "Chats",
      icon: <Icons.IoChatbubbleEllipsesOutline size={20} />,
      href: URLS.CHATS,
    },
    {
      name: "Documents",
      icon: <Icons.IoDocumentsOutline size={20} />,
      href: URLS.DOCUMENTS,
    },
    { name: "Users", icon: <Icons.TbUsers size={20} />, href: URLS.USERS },
    {
      name: "Roles",
      icon: <Icons.RiUserSettingsLine size={20} />,
      href: URLS.ROLES,
    },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <motion.div
        animate={{ width: isOpen ? 240 : 72 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="h-full bg-white/70 dark:bg-gray-900/80 backdrop-blur-md
                   text-gray-800 dark:text-gray-100
                   border-r border-gray-200 dark:border-gray-700
                   flex flex-col relative shadow-lg"
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute -right-4 top-0 z-20 w-10 h-10
             flex items-center justify-center 
             rounded-full bg-white dark:bg-gray-800 
             text-indigo-600 dark:text-indigo-400 
             border border-gray-200 dark:border-gray-700
             shadow-lg hover:shadow-xl
             transition-all duration-200 hover:scale-110"
        >
          {isOpen ? (
            <Icons.MdKeyboardDoubleArrowLeft size={20} />
          ) : (
            <Icons.MdKeyboardDoubleArrowRight size={20} />
          )}
        </button>
        <div className="flex-1 overflow-hidden">
          {isOpen ? (
            <SidebarLeft items={dataMenu} />
          ) : (
            <SidebarCollapsed items={dataMenu} />
          )}
        </div>
      </motion.div>

      <motion.div
        layout
        className="flex-1 overflow-y-auto 
                   bg-gray-50 dark:bg-gray-800 
                   text-gray-900 dark:text-gray-100 
                   transition-colors duration-300 p-6"
      >
        {children}
      </motion.div>
    </div>
  );
}
