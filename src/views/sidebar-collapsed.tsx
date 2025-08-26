import { FiLogOut } from "react-icons/fi";
import LinkCustom from "../components/common/link-custom";

interface ISidebarItem {
  name: string;
  icon?: React.ReactNode;
  href: string;
}

export default function SidebarCollapsed({ items }: { items: ISidebarItem[] }) {
  return (
    <div className="flex flex-col justify-between h-full py-6">
      <div className="flex flex-col items-center space-y-6">
        <img
          src="https://i.pravatar.cc/40"
          alt="User Avatar"
          className="w-10 h-10 rounded-full border-2 border-indigo-500"
        />
        {items.map((item, idx) => {
          return (
            <span className="w-full">
              <LinkCustom key={idx} href={item.href} icon={item.icon} />
            </span>
          );
        })}
      </div>
      <div className="flex flex-col items-center space-y-4 border-t pt-3 border-t-gray-200">
        <button
          title="Logout"
          className="pt-3 px-3 cursor-pointer rounded-lg text-gray-600 dark:text-gray-900
                     transition-colors group relative"
        >
          <FiLogOut size={18} />
        </button>
      </div>
    </div>
  );
}
