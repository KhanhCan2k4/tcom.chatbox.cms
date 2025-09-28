import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ConversationAPI } from "../../api/conversation-api";

export function useConversation(selectedId: string | null) {
  const queryClient = useQueryClient();
  const conversationsQuery = useQuery({
    queryKey: ["conversations"],
    queryFn: () => ConversationAPI.getAllConversations(),
  });

  const detailQuery = useQuery({
    queryKey: ["conversation", selectedId],
    queryFn: () => ConversationAPI.getDetailConversation(selectedId!),
    enabled: !!selectedId,
  });
  const pendingQuery = useQuery({
    queryKey: ["pending-conversations"],
    queryFn: ConversationAPI.getPendingConversations,
  });

  const messagesQuery = useQuery({
    queryKey: ["messages", selectedId],
    queryFn: () => ConversationAPI.getListMessages(selectedId!),
    enabled: !!selectedId,
  });

  const joinConversationMutation = useMutation({
    mutationFn: (conversationId: string) =>
      ConversationAPI.joinConversation(conversationId),
    onSuccess: (conversation, conversationId) => {
      queryClient.setQueryData(["pending-conversations"], (oldData: any) => {
        if (!oldData) return oldData;
        return oldData.filter((c: any) => c.id !== conversationId);
      });
      queryClient.setQueryData(
        ["conversation", conversationId],
        (oldData: any) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            isAccepted: true,
          };
        },
      );
      queryClient.setQueryData(["conversations"], (oldData: any) => {
        if (!oldData) return [conversation];
        return [conversation, ...oldData];
      });
    },
  });

  const removeConversationMutation = useMutation({
    mutationFn: (conversationId: string) =>
      ConversationAPI.removeConversation(conversationId),

    onSuccess: (_, conversationId) => {
      queryClient.setQueryData(["conversations"], (oldData: any) => {
        if (!oldData) return oldData;
        return oldData.filter((c: any) => c.id !== conversationId);
      });

      queryClient.setQueryData(["pending-conversations"], (oldData: any) => {
        if (!oldData) return oldData;
        return oldData.filter((c: any) => c.id !== conversationId);
      });
      queryClient.removeQueries({
        queryKey: ["conversation", conversationId],
        exact: true,
      });
    },
  });

  return {
    // list
    conversationsData: conversationsQuery.data,
    isLoadingConversations: conversationsQuery.isLoading,

    conversationData: detailQuery.data?.data,
    isLoadingConversationData: detailQuery.isLoading,

    pendingConversations: pendingQuery.data,
    isLoadingPending: pendingQuery.isLoading,

    messsagesData: messagesQuery.data,
    isLoadingMessageData: messagesQuery.isLoading,

    joinConversation: joinConversationMutation.mutate,
    isJoiningConversation: joinConversationMutation.isPending,

    // remove
    removeConversation: removeConversationMutation.mutate,
    isRemovingConversation: removeConversationMutation.isPending,
    errorRemovingConversation: removeConversationMutation.error,
  };
}
