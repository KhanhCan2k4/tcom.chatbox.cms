import { useParams } from "react-router-dom";
import ConversationItem from "./conversation-item";
interface IConversationList {
  items: any[] | undefined;
  loading: boolean;
}

export default function ConversationList({
  items,
  loading,
}: IConversationList) {
  const { id } = useParams();
  return (
    <div className="h-full w-full overflow-y-auto">
      {items && items.length === 0 && !loading && (
        <div className="flex items-center justify-center h-full font-medium">
          No conversations
        </div>
      )}
      {items?.map((item, index) => (
        <ConversationItem
          isSelected={id === item.id}
          id={item.id}
          key={index}
          sender={{
            id: item?.receiver?.id,
            fullname: item?.receiver?.fullname,
          }}
          title={item.title}
          lastMessage={{
            content: item.lastMessage?.content,
            createdAt: item.lastMessage?.createdAt,
          }}
        />
      ))}
    </div>
  );
}
