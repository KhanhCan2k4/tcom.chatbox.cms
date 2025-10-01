const URLS = {
  HOME: "/home",
  CONVERSATIONS: "/conversations",
  CONVERSATION_DETAIL: "/conversations/:id",
  DOCUMENTS: "/documents",
  DOCUMENT_DETAIL: (id: string) => `/documents/${id}`,
  USERS: "/users",
  ROLES: "/roles",
  SETTINGS: "/settings",
  LOGOUT: "/logout",
  LOGIN: "/login",
  SETTING: "/setting",
  FORBIDDEN: "/forbidden",
};

export default URLS;
