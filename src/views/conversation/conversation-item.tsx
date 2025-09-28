import dayjs from "dayjs";
import { RiQuestionAnswerLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import { useAppProvider } from "../../providers/app-provider";
import { avatarUrl } from "../../constants/avatar-url";

interface IConversationItem {
  id: string;
  title: string;
  lastMessage: {
    content: string;
    createdAt: string;
  };
  isSelected: boolean;
  sender: {
    id: string;
    fullname: string;
  };
}
export default function ConversationItem({
  id,
  title,
  lastMessage,
  isSelected,
  sender,
}: IConversationItem) {
  const { onlineUserIds } = useAppProvider();
  const lastMessageContent =
    lastMessage.content?.length > 50
      ? `${lastMessage.content.substring(0, 50)}...`
      : lastMessage?.content;
  return (
    <Link
      to={`/conversation/${id}`}
      className={`w-full p-2 rounded-xl ${isSelected ? "bg-[#f1f5fd]" : "bg-white"} flex items-start mb-3 cursor-pointer`}
    >
      <div className="h-12 w-14 rounded-full mr-3 relative">
        {title === "default" ? (
          <img
            className="w-full h-full rounded-full object-cover border-2 border-gray-300"
            src={`${avatarUrl}${sender.fullname}`}
            alt="avatar"
          />
        ) : (
          <div className="w-full h-full border-2 border-gray-300 flex items-center justify-center rounded-full bg-blue-500 text-white">
            <RiQuestionAnswerLine size={20} />
            <img
              className="w-5 h-5 absolute right-0 bottom-0 rounded-full object-cover border-2 border-gray-300"
              src={`${avatarUrl}${sender.fullname}`}
              alt="avatar"
            />
          </div>
        )}
        <div
          className={`h-3 w-3 absolute rounded-full ${onlineUserIds.includes(sender.id) ? "bg-green-500" : "bg-gray-400"} top-0 left-0 border-1 border-white`}
        ></div>
      </div>
      <div className="w-full">
        <div className="flex items-center justify-between">
          <div className="mb-2 font-medium">
            {title === "default" ? sender.fullname : title}
          </div>
          <div className="mb-2 text-xs text-gray-400">
            {dayjs(lastMessage.createdAt).fromNow()}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-400">{lastMessageContent}</div>
          <div className="h-4 w-4 text-xs flex items-center justify-center text-white rounded-full bg-gradient-to-r from-[#0b72ff] to-[#1c43af] ml-auto">
            1
          </div>
        </div>
      </div>
    </Link>
  );
}
