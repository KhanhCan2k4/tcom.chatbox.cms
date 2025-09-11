import Icons from "../constants/icons";
import LinkCustom from "../components/common/link-custom";
import type { ISidebarItem } from "../constants/interfaces";
import { useAuth } from "../hooks/auth/use-auth";
import { useNavigate } from "react-router-dom";
import URLS from "../constants/urls";

export default function SidebarLeft({ items }: { items: ISidebarItem[] }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate(URLS.LOGIN, { replace: true });
  }
  return (
    <aside className="w-full h-screen flex flex-col">
      <div className="flex flex-col items-center py-6">
        <img
          src={`https://avatar.iran.liara.run/username?username=${user?.fullname}`}
          alt="avatar"
          width={64}
          height={64}
          className="rounded-full"
        />
        <p className="mt-3 font-bold text-lg text-gray-800 dark:text-gray-200">
          {user?.fullname}
        </p>
        <span className="font-extralight text-sm text-gray-800 dark:text-gray-200">
          {user?.roleName}
        </span>
      </div>
      <nav className="flex-1 flex flex-col gap-2 overflow-hidden">
        {items.map((item, index) => (
          <LinkCustom
            key={index}
            href={item.href}
            icon={item.icon}
            label={item.name}
            variant="sidebar"
          />
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="cursor-pointer border-t border-gray-300 dark:border-gray-700 
                   flex items-center gap-3 px-3 py-6 text-sm font-bold 
                   text-gray-600 dark:text-gray-300 hover:text-red-500 transition"
      >
        <Icons.IoLogOutOutline size={24} />
        Log Out
      </button>
    </aside>
  );
}
