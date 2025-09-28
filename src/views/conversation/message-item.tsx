import { IoCheckmarkDone } from "react-icons/io5";
import { avatarUrl } from "../../constants/avatar-url";

interface IMessageItem {
  isOwn: boolean;
  content: string;
  isRead: boolean;
  sender: string;
}
export default function MessageItem({
  isOwn,
  content,
  isRead,
  sender,
}: IMessageItem) {
  if (isOwn) {
    return (
      <div className="flex justify-end mb-3">
        <div className="flex items-center">
          <div className="max-w-[600px] bg-[#037dff] text-white rounded-xl rounded-tr-none p-2 border-1 border-gray-300">
            <p className="w-full mb-1 break-words text-[14px]">{content}</p>
            <div className="flex items-center">
              <span className="w-10 block text-xs rounded-2xl ml-auto">
                12:38
              </span>
              {/* <IoCheckmarkDone /> */}
            </div>
          </div>
          <div className="w-12 h-12 rounded-full"></div>
        </div>
      </div>
    );
  }
  return (
    <div className="mb-3">
      <div className="flex items-center">
        <div className="w-12 h-12 rounded-full mr-2">
          <img
            className="w-full h-full rounded-full object-cover border-2 border-gray-300"
            src={`${avatarUrl}${sender}`}
            alt="avatar"
          />
        </div>
        <div className="max-w-[600px] bg-[#f5f8fe] rounded-xl rounded-tl-none p-2 border-1 border-gray-300">
          <p className="w-full mb-1 break-words text-[14px]">{content}</p>
          <span className="w-10 block text-xs text-gray-400 rounded-2xl ml-auto">
            12:38
          </span>
        </div>
      </div>
    </div>
  );
}
