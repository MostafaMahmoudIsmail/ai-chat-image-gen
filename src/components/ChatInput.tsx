import { useState } from "react";
import { SendHorizonal, Image, MessageSquare } from "lucide-react";
import { MessageType } from "../types";

interface ChatInputProps {
  onSend: (message: string, type: MessageType) => void;
  isLoading: boolean;
}

export const ChatInput = ({ onSend, isLoading }: ChatInputProps) => {
  const [input, setInput] = useState("");
  const [type, setType] = useState<MessageType>("text");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSend(input.trim(), type);
    setInput("");
  };

  return (
    <form className="chatbox" onSubmit={handleSubmit}>
      <div className="chatbox-toolbar">
        <button
          type="button"
          className={`chatbox-mode ${type === "text" ? "active" : ""}`}
          onClick={() => setType("text")}
        >
          <MessageSquare size={18} />
        </button>
        <button
          type="button"
          className={`chatbox-mode ${type === "image" ? "active" : ""}`}
          onClick={() => setType("image")}
        >
          <Image size={18} />
        </button>
      </div>

      <input
        className="chatbox-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={
          type === "text"
            ? "Type a question..."
            : "Describe the image you want..."
        }
        disabled={isLoading}
      />
      <button
        type="submit"
        className="chatbox-send"
        disabled={!input.trim() || isLoading}
      >
        <SendHorizonal size={20} />
      </button>
    </form>
  );
};
