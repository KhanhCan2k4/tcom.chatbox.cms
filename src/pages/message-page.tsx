import { useEffect } from "react";
import { ChatWidget } from "chat-widget";
import "chat-widget/dist/cjs/chat-widget.css";

export default function MessagePage() {
  useEffect(() => {
    document.title = "Messages - TCOM";
  }, []);
  return <ChatWidget scope="external" />;
}
