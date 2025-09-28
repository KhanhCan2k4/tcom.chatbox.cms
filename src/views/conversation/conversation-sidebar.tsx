import { useParams } from "react-router-dom";
import { useConversation } from "../../hooks/conversation/use-conversation";
import ConversationSearchBar from "./conversation-search-bar";
import ConversationTabsFilter from "./conversation-tabs-filter";
import { useState } from "react";
import ConversationList from "./conversation-list";

export default function ConversationSidebar() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("all");
  const {
    conversationsData,
    pendingConversations,
    isLoadingConversations,
    isLoadingPending,
  } = useConversation(id || null);

  return (
    <div className="w-[500px] h-full flex flex-col">
      <div className="w-full mb-3">
        <ConversationSearchBar />
        <ConversationTabsFilter activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {activeTab === "all" && (
        <ConversationList
          items={conversationsData?.data?.data}
          loading={isLoadingConversations}
        />
      )}
      {activeTab === "pending" && (
        <ConversationList
          items={pendingConversations?.data?.data}
          loading={isLoadingPending}
        />
      )}
    </div>
  );
}
