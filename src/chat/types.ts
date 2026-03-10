export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  createdAt: Date
  /** 是否为正在流式输出的助手消息（显示打字光标） */
  isStreaming?: boolean
}
