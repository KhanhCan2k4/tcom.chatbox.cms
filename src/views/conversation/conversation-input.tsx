import { IoMdSend } from "react-icons/io";
import { useParams } from "react-router-dom";
import { useConversation } from "../../hooks/conversation/use-conversation";
import { useEffect, useState } from "react";
import { useAppProvider } from "../../providers/app-provider";
import { useAuth } from "../../hooks/auth/use-auth";
import { SocketType } from "../../constants/socket.constaints";

export default function ConversationInput() {
  const { id } = useParams();
  const { conversationData, joinConversation } = useConversation(id || null);
  const [input, setInput] = useState<string>("");
  const { socket } = useAppProvider();
  const { user } = useAuth();

  const handleSend = async () => {
    if (!input.trim()) return;
    try {
      if (!conversationData?.isAccepted && id) {
        await joinConversation(id);
        socket.emit(SocketType.SEND_MESSAGE, {
          query: {
            chatId: id,
            content: `${user.fullname} will assist you with this conversation.`,
          },
          creatorId: user.sub,
        });
      }
      socket.emit(SocketType.SEND_MESSAGE, {
        query: { chatId: id, content: input },
        creatorId: user.sub,
      });
      setInput("");
    } catch (error) {}
  };
  return (
    <div className=" bg-white left-0 right-0 z-10 py-2">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="w-[calc(100%-9rem)] h-12 rounded-2xl bg-[#f5f8ff] px-3 border-1 border-gray-200 py-2 mx-auto flex items-center"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="outline-0 w-full"
          placeholder={
            conversationData?.isAccepted
              ? "Type a message..."
              : "Start messaging support ..."
          }
        />
        <button
          onClick={handleSend}
          className="h-10 w-10 flex items-center justify-center text-[#234feb] cursor-pointer rounded-full hover:bg-gray-300"
        >
          <IoMdSend size={20} />
        </button>
      </form>
    </div>
  );
}
