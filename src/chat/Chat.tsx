import { useState, useCallback, useRef } from 'react'
import { MessageList } from './components/MessageList'
import { ChatInput } from './components/ChatInput'
import { searchKnowledge, KNOWLEDGE_CATEGORIES } from './knowledgeBase'
import { isWithinBankingDomain, OUT_OF_SCOPE_REPLY } from './domainGuard'
import type { ChatMessage } from './types'

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function buildReplyFromKnowledge(userText: string): string {
  if (!isWithinBankingDomain(userText)) {
    return OUT_OF_SCOPE_REPLY
  }
  const hits = searchKnowledge(userText)
  if (hits.length === 0) {
    return `您好，您咨询的「${userText}」暂无匹配的知识库条目。\n\n您可尝试输入以下领域关键词：\n- **银行信用卡**：分期、额度、积分、手续费\n- **消费贷款**：利率、还款、产品说明\n- **金融理财**：理财、基金、保险\n- **银行手续费/利率**：费率、年化、收费\n- **金融消费安全**：反欺诈、消费者保护、征信\n\n如需人工服务，请联系银行客服或监管机构。`
  }
  let reply = `根据知识库，为您整理如下内容：\n\n`
  hits.forEach((entry, i) => {
    const categoryName = KNOWLEDGE_CATEGORIES[entry.category]
    reply += `### ${i + 1}. ${entry.title}（${categoryName}）\n\n${entry.content}\n\n`
  })
  reply += '---\n*以上内容来源于内部知识库（银行官网、监管资料等），具体以各机构最新规则与合同为准。*'
  return reply
}

/** 流式打字：每批输出的字符数；间隔约 20ms，约 50 字/秒 */
const STREAM_CHUNK_SIZE = 2
const STREAM_INTERVAL_MS = 18

export function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const streamTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const handleSend = useCallback(() => {
    const text = input.trim()
    if (!text || isLoading) return

    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: text,
      createdAt: new Date(),
    }
    const assistantId = generateId()
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      createdAt: new Date(),
      isStreaming: true,
    }
    setMessages((prev) => [...prev, userMessage, assistantMessage])
    setInput('')
    setIsLoading(true)

    const fullReply = buildReplyFromKnowledge(text)
    let index = 0

    const streamNext = () => {
      index = Math.min(index + STREAM_CHUNK_SIZE, fullReply.length)
      const content = fullReply.slice(0, index)
      const done = index >= fullReply.length

      setMessages((prev) => {
        const next = [...prev]
        const last = next[next.length - 1]
        if (last?.id === assistantId) {
          next[next.length - 1] = {
            ...last,
            content,
            isStreaming: !done,
          }
        }
        return next
      })

      if (done) {
        if (streamTimerRef.current) {
          clearInterval(streamTimerRef.current)
          streamTimerRef.current = null
        }
        setIsLoading(false)
        return
      }
    }

    // 先延迟一小段时间再开始打字，让 loading 状态可见
    setTimeout(() => {
      streamNext()
      streamTimerRef.current = setInterval(streamNext, STREAM_INTERVAL_MS)
    }, 400)
  }, [input, isLoading])

  return (
    <div className="flex h-screen flex-col bg-slate-50 text-slate-800">
      <header className="shrink-0 border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
        <h1 className="text-center text-lg font-semibold text-slate-800">
          银行金融消费领域助手
        </h1>
        <p className="text-center text-xs text-slate-500 mt-0.5">
          信用卡 · 消费贷款 · 理财 · 手续费 · 利率 · 金融安全
        </p>
      </header>
      <MessageList messages={messages} isLoading={isLoading} />
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={handleSend}
        disabled={isLoading}
      />
    </div>
  )
}
