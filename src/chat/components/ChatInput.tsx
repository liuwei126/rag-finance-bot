import { useRef, useEffect } from 'react'

export interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled?: boolean
  placeholder?: string
}

const MIN_ROWS = 1
const MAX_ROWS = 8

export function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
  placeholder = '输入银行/信用卡/贷款/理财/手续费/利率/金融安全相关问题...',
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    const lineHeight = 24
    const rows = Math.min(
      MAX_ROWS,
      Math.max(MIN_ROWS, Math.ceil(el.scrollHeight / lineHeight))
    )
    el.style.height = `${rows * lineHeight}px`
  }, [value])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="mx-auto max-w-3xl">
        <div className="relative flex rounded-2xl border border-slate-300 bg-slate-50 shadow-sm focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-400/20">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            rows={MIN_ROWS}
            className="min-h-[52px] w-full resize-none rounded-2xl border-0 bg-transparent px-4 py-3 pr-14 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 disabled:opacity-50"
          />
          <button
            type="button"
            onClick={onSend}
            disabled={disabled || !value.trim()}
            className="absolute right-2 bottom-2 flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white transition hover:bg-sky-600 disabled:pointer-events-none disabled:opacity-40"
            aria-label="发送"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-slate-500">
          Enter 发送，Shift + Enter 换行
        </p>
      </div>
    </div>
  )
}
