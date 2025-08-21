import { Link } from "react-router-dom";
import Icons from "../constants/icons";
import LinkCustom from "../components/common/custom-link";
import URLS from "../constants/urls";

export default function SidebarLeft() {
  const dataMenu = [
    { name: "Home", icon: <Icons.IoGrid size={20} />, href: URLS.HOME },
    {
      name: "Chat",
      icon: <Icons.IoChatbubbleEllipsesOutline size={20} />,
      href: URLS.CHAT,
    },
    {
      name: "Document",
      icon: <Icons.IoDocumentsOutline size={20} />,
      href: URLS.DOCUMENTS,
    },
    { name: "Users", icon: <Icons.TbUsers size={20} />, href: URLS.USERS },
  ];

  return (
    <aside className="w-full h-screen bg-white dark:bg-gray-900 flex flex-col justify-start pr-3">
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

      <nav className="flex-1 flex flex-col gap-2">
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

      <div className="px-6 py-16">
        <Link
          to={URLS.LOGOUT}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-red-500 transition"
        >
          <Icons.IoLogOutOutline size={20} />
          Log Out
        </Link>
      </div>
    </aside>
  );
}
