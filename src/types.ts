export type MessageType = 'text' | 'image';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type: MessageType;
  timestamp: number;
}
