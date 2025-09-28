import { IoSearch } from "react-icons/io5";

export default function ConversationSearchBar() {
  return (
    <div className="bg-white w-full mb-3 h-10 rounded flex items-center p-2 border-1 border-gray-300">
      <IoSearch size={20} className="mr-2" />
      <input className="w-full outline-0" placeholder="Search" />
    </div>
  );
}
