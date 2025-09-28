import { useParams } from "react-router-dom";
import ConversationHeaderWindow from "./conversation-header-window";
import ConversationInput from "./conversation-input";
import MessageItem from "./message-item";
import Logo from "../../assets/images/logo.svg";
import { useConversation } from "../../hooks/conversation/use-conversation";
import { useAuth } from "../../hooks/auth/use-auth";
import { useEffect } from "react";
import { useAppProvider } from "../../providers/app-provider";
import { useQueryClient } from "@tanstack/react-query";
import { SocketType } from "../../constants/socket.constaints";
export default function ConversationWindow() {
  const { id } = useParams();
  const { messsagesData, conversationData } = useConversation(id || null);
  const { user } = useAuth();
  const { socket } = useAppProvider();
  const queryClient = useQueryClient();

  useEffect(() => {
    socket.emit(SocketType.JOIN_CHAT, {
      userId: user.sub,
      chatId: id,
      messageIds: [],
    });
    socket.on(SocketType.RESPONSE_MESSAGE, (data: any) => {
      const newMessage = data.data.message;
      queryClient.setQueryData(["messages", id], (oldData: any) => {
        if (!oldData) {
          return {
            messages: [newMessage],
          };
        }
        return {
          ...oldData,
          messages: [newMessage, ...oldData.messages],
        };
      });
      queryClient.setQueryData(["conversations"], (oldData: any) => {
        if (!oldData) return oldData;
        const index = oldData.findIndex((conv: any) => conv.id === id);
        const updatedConv = {
          ...oldData[index],
          lastMessage: newMessage,
        };
        return index === 0
          ? [updatedConv, ...oldData.slice(1)]
          : [
              updatedConv,
              ...oldData.filter((_: any, i: number) => i !== index),
            ];
      });
    });

    return () => {
      socket.off(SocketType.RESPONSE_MESSAGE);
    };
  }, [socket, id]);

  if (!id) {
    return (
      <div className="h-full relative border-1 flex items-center justify-center w-full rounded border-gray-300 bg-white">
        <div>
          <img src={Logo} alt="tcom logo" className="w-40 mb-3" />
          <h5 className="font-medium text-2xl">TCOM conversation</h5>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full relative border-1 flex flex-col w-full rounded border-gray-300 bg-white">
      <ConversationHeaderWindow />
      <div className="h-full w-full px-4 overflow-y-auto py-5 flex flex-col-reverse hidden-scrollbar">
        {messsagesData &&
          messsagesData.messages.map((msg, index) => (
            <MessageItem
              sender={conversationData?.receiver?.fullname || ""}
              isRead={msg.isRead}
              key={index}
              content={msg?.content}
              isOwn={msg.createdByUserId === user.sub || !msg.createdByUserId}
            />
          ))}
      </div>
      <ConversationInput />
    </div>
  );
}
