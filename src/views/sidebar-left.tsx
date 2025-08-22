import { Link } from "react-router-dom";
import Icons from "../constants/icons";
import LinkCustom from "../components/common/link-custom";
import URLS from "../constants/urls";

export default function SidebarLeft() {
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
  ];

  return (
    <aside className="w-full h-screen flex flex-col">
      <div className="flex flex-col items-center py-6">
        <img
          src="https://i.pravatar.cc/150?img=3"
          alt="avatar"
          width={64}
          height={64}
          className="rounded-full"
        />
        <p className="mt-3 font-bold text-lg text-gray-800 dark:text-gray-200">
          Henry Jabbawockiez
        </p>
      </div>

      <nav className="flex-1 flex flex-col gap-2 overflow-y-auto">
        {dataMenu.map((item, index) => (
          <LinkCustom
            key={index}
            href={item.href}
            icon={item.icon}
            label={item.name}
            variant="sidebar"
          />
        ))}
      </nav>

      <Link
        to={URLS.LOGOUT}
        className="border-t border-gray-300 dark:border-gray-700 flex cursor-pointerflex items-center gap-3 px-3 py-6 text-sm font-bold text-gray-600 dark:text-gray-300 hover:text-red-500 transition"
      >
        <Icons.IoLogOutOutline size={24} />
        Log Out
      </Link>
    </aside>
  );
}
