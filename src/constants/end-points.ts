const API_URL = `${import.meta.env.VITE_API_URL}/api`;

const API_END_POINTS = {
  AUTH: {
    LOGIN: `/auth/login`,
    FORGOT_PASSWORD: `/auth/forgot-password`,
    RESET_PASSWORD: `/auth/reset-password`,
    ME: `/auth/me`,
  },
  DOCUMENT: {
    PAGINATED: `/documents/paginated`,
    DETAIL: (id: string) => `/documents/${id}`,
    UPDATED: (id: string) => `/documents/${id}`,
    DELETED: (id: string) => `/documents/${id}`,
  },
  CONVERSATION_HISTORY: {
    GET: `/chat/batched`,
    CREATE: `/chat`,
    UPDATE: `/chat`,
    DELETE: (id: string) => `/chat/${id}`,
  },
  GEMINI: {
    EMBEDDING: `/gemini/generate-embedding`,
    RESPONSE: `/gemini/generate-response`,
    SUMMARY: `/gemini/generate-summary`,
  },
  OPEN_AI: {
    GENERATE: `/openai/generate`,
  },
  USER: {},
  ROLE: {
    GET: "/roles",
    DETAIL: (id: string) => `/roles/${id}`,
    CREATE: `/roles`,
    UPDATE: (id: string) => `/roles/${id}`,
    DELETE: (id: string) => `/roles/${id}`,
  },
  PERMISSION: {
    GET: "/permissions",
    BY_ROLE: (roleId: string) => `/permissions/by-role/${roleId}`,
  },
};

export { API_URL, API_END_POINTS };
