import { IoSearch } from "react-icons/io5";
import { useConversations } from "../../hooks/conversation/use-conversations";
import { useState } from "react";

export default function ConversationSearchBar() {
  const [searchKeyword, setSearchKeyWord] = useState("");
  const {} = useConversations({
    searchKeyword,
    mode: "normal",
  });
  return (
    <div className="bg-white w-full mb-3 h-10 rounded flex items-center p-2 border border-gray-300">
      <IoSearch size={20} className="mr-2 text-gray-500" />
      <input
        className="w-full outline-0"
        placeholder="Search"
        value={searchKeyword}
        onChange={(e) => setSearchKeyWord(e.target.value)}
      />
    </div>
  );
}
