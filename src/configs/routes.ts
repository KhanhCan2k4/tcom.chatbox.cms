import ChatPage from "../pages/chat-page";
import DocumentPage from "../pages/document-page";
import HomePage from "../pages/home-page";
import LoginPage from "../pages/login-page";
import UsersPage from "../pages/users-page";

export const publicRoutes = [
  {
    path: "/login",
    element: LoginPage,
    layout: "auth",
  },
];

export const privateRoutes = [
  {
    path: "/home",
    element: HomePage,
    layout: "main",
    child: null,
  },
  {
    path: "/chat",
    element: ChatPage,
    layout: "main",
    child: null,
  },
  {
    path: "/document",
    element: DocumentPage,
    layout: "main",
    child: null,
  },
  {
    path: "/users",
    element: UsersPage,
    layout: "main",
    child: null,
  },
];
