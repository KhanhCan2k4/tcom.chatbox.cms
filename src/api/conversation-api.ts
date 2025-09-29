import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";

export type TConversation = {
  id: string;
  title: string;
  lastMessage: TMessage;
  messages?: TMessage[];
  type: number;
  receiver: TReceiver | null;
  isAccepted?: boolean;
};

export type TReceiver = {
  id: string;
  email: string;
  fullname: string;
  createdAt: string;
};

export type TMessage = {
  id: string;
  content: string;
  createdByUserId: string;
  createdAt: string;
  isRead: boolean;
  updatedAt: string;
  deletedAt: string;
};

export type TListMessages = {
  messages: TMessage[];
  cursors: {
    first: string;
    last: string;
  };
  hasMore: {
    prev: boolean;
    next: boolean;
  };
};

export class ConversationAPI {
  static async getAllConversations(): Promise<
    PaginatedResponse<TConversation>
  > {
    try {
      const res = await api.get(
        `${API_END_POINTS.CONVERSATION.BATCHED}?type=1`,
      );
      return res.data;
    } catch (error) {
      console.error("getAllConversations error:", error);
      throw error;
    }
  }

  static async getPendingConversations(): Promise<
    PaginatedResponse<TConversation>
  > {
    try {
      const res = await api.get(
        `${API_END_POINTS.CONVERSATION.PENDDING_SUPPORT_LIST}?type=1`,
      );
      return res.data;
    } catch (error) {
      console.error("getPendingConversations error:", error);
      throw error;
    }
  }

  static async getListMessages(id: string): Promise<TListMessages> {
    try {
      const res = await api.get(
        `${API_END_POINTS.CONVERSATION.MESSAGES}?chatId=${id}`,
      );
      return res.data.data;
    } catch (error) {
      console.error("getListMessages error:", error);
      throw error;
    }
  }

  static async joinConversation(
    conversationId: string,
  ): Promise<ApiResponse<TConversation>> {
    try {
      const res = await api.post(
        `${API_END_POINTS.CONVERSATION.JOIN_SUPPORT}/${conversationId}`,
      );
      return res.data;
    } catch (error) {
      console.error("joinConversation error:", error);
      throw error;
    }
  }

  static async getDetailConversation(
    conversationId: string,
  ): Promise<ApiResponse<TConversation>> {
    try {
      const res = await api.get(
        `${API_END_POINTS.CONVERSATION.CHAT}/${conversationId}`,
      );
      return res.data;
    } catch (error) {
      console.error("getDetailConversation error:", error);
      throw error;
    }
  }

  static async removeConversation(conversationId: string): Promise<boolean> {
    try {
      await api.delete(`${API_END_POINTS.CONVERSATION.CHAT}/${conversationId}`);
      return true;
    } catch (error) {
      console.error("removeConversation error:", error);
      return false;
    }
  }
}
