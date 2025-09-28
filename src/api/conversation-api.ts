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
      const res = await api.get(`/chat/batched?type=1`);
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
      const res = await api.get(`/chat/admin/list?type=1`);
      return res.data;
    } catch (error) {
      console.error("getPendingConversations error:", error);
      throw error;
    }
  }

  static async getListMessages(id: string): Promise<TListMessages> {
    try {
      const res = await api.get(`/messages?chatId=${id}`);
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
      const res = await api.post(`/chat/admin/join/${conversationId}`);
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
      const res = await api.get(`/chat/${conversationId}`);
      return res.data;
    } catch (error) {
      console.error("getDetailConversation error:", error);
      throw error;
    }
  }

  static async removeConversation(conversationId: string): Promise<boolean> {
    try {
      await api.delete(`/chat/${conversationId}`);
      return true;
    } catch (error) {
      console.error("removeConversation error:", error);
      return false;
    }
  }
}
