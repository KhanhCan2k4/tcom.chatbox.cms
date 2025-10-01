const URLS = {
  HOME: "/home",
  CONVERSATIONS: "/conversations",
  CONVERSATION_DETAIL: "/conversations/:id",
  DOCUMENTS: "/documents",
  DOCUMENT_DETAIL: (id: string) => `/documents/${id}`,
  USERS: "/users",
  ROLES: "/roles",
  SETTINGS: "/settings",
  MESSAGES: "/messages",
  MESSAGE_DETAIL: (id: string) => `/messages/${id}`,
  LOGOUT: "/logout",
  LOGIN: "/login",
  SETTING: "/setting",
  FORBIDDEN: "/forbidden",
};

export default URLS;
