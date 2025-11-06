import { Message } from "../types";

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";
  return (
    <div className={`bubble ${isUser ? "user" : "bot"}`}>
      {message.type === "text" ? (
        <p>{message.content}</p>
      ) : (
        <img src={message.content} alt="generated" />
      )}
      <span className="bubble-time">
        {new Date(message.timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  );
};
