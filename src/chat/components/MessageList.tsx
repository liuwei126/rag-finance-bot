import { useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'
import type { Components } from 'react-markdown'
import type { ChatMessage } from '../types'

export interface MessageListProps {
  messages: ChatMessage[]
  isLoading?: boolean
}

const markdownComponents: Components = {
  code({ node, className, children, ...props }) {
    const inline = 'inline' in props && (props as { inline?: boolean }).inline
    if (inline) {
      return (
        <code className="message-content-inline-code" {...props}>
          {children}
        </code>
      )
    }
    const match = /language-(\w+)/.exec(className || '')
    const code = String(children).replace(/\n$/, '')
    return match ? (
      <SyntaxHighlighter
        PreTag="div"
        style={oneLight}
        language={match[1]}
        customStyle={{ margin: '0.5em 0', borderRadius: '0.5rem', fontSize: '0.85em' }}
        codeTagProps={{ style: { fontFamily: 'ui-monospace, monospace' } }}
      >
        {code}
      </SyntaxHighlighter>
    ) : (
      <code className="message-content-inline-code" {...props}>
        {children}
      </code>
    )
  },
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // 自动滚动到底部：消息列表或最后一条助手消息内容更新时
  const lastMsg = messages[messages.length - 1]
  const lastContentLen = lastMsg?.role === 'assistant' ? lastMsg.content.length : 0
  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages.length, lastContentLen])

  return (
    <div
      ref={scrollContainerRef}
      className="flex-1 overflow-y-auto px-4 py-6 bg-slate-50 scroll-smooth"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        {messages.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-center text-slate-500">
            <p className="text-lg font-medium text-slate-600">银行金融消费领域助手</p>
            <p className="mt-2 text-sm">仅回答：信用卡、消费贷款、理财、手续费、利率、金融安全相关问题</p>
            <p className="mt-1 text-xs">在下方输入问题，按 Enter 发送</p>
          </div>
        )}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 ${
              msg.role === 'user'
                ? 'flex-row-reverse'
                : 'bg-white rounded-2xl px-4 py-3 shadow-sm border border-slate-200'
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                msg.role === 'user'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-sky-500 text-white'
              }`}
            >
              {msg.role === 'user' ? '我' : '库'}
            </div>
            <div
              className={`min-w-0 flex-1 overflow-hidden ${
                msg.role === 'user' ? 'text-right' : ''
              }`}
            >
              <div className="text-xs font-medium text-slate-500 mb-1">
                {msg.role === 'user' ? '我' : '知识库助手'}
              </div>
              {msg.role === 'assistant' && msg.isStreaming && !msg.content ? (
                <div className="flex items-center gap-1 py-2">
                  <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.3s]" />
                  <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.15s]" />
                  <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-sky-400" />
                </div>
              ) : (
                <div
                  className={`message-content message-content--light text-sm ${
                    msg.role === 'user' ? 'text-slate-700' : 'text-slate-600'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <>
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={markdownComponents}
                      >
                        {msg.content}
                      </ReactMarkdown>
                      {msg.isStreaming && (
                        <span
                          className="inline-block w-2 h-4 ml-0.5 align-middle bg-sky-500 animate-pulse"
                          aria-hidden
                        />
                      )}
                    </>
                  ) : (
                    <span className="whitespace-pre-wrap">{msg.content}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 text-sm font-medium text-white">
              库
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-1 py-2">
              <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.3s]" />
              <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.15s]" />
              <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-sky-400" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
