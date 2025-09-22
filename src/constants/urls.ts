const URLS = {
  HOME: "/home",
  CHATS: "/chats",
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
