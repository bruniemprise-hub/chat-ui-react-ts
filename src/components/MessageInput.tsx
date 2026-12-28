import React, { useState } from 'react'
import useChatStore from '../store/useChatStore'

const EMOJIS = ['😀','👍','❤️','🔥','🚀','😂','🎉','💯']

const MessageInput: React.FC = () => {
  const sendMessage    = useChatStore((s) => s.sendMessage)
  const currentRoomId  = useChatStore((s) => s.currentRoomId)
  const rooms          = useChatStore((s) => s.rooms)
  const [text, setText]           = useState('')
  const [showEmoji, setShowEmoji] = useState(false)

  const room = rooms.find((r) => r.id === currentRoomId)

  const handleSend = () => {
    if (!text.trim()) return
    sendMessage(text.trim())
    setText('')
    setShowEmoji(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border-t border-gray-800 p-4">
      {showEmoji && (
        <div className="mb-2 flex flex-wrap gap-2 rounded-xl border border-gray-700 bg-gray-800 p-3">
          {EMOJIS.map((em) => (
            <button
              key={em}
              onClick={() => setText((p) => p + em)}
              className="text-xl transition-transform hover:scale-125"
            >
              {em}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowEmoji((p) => !p)}
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gray-800 text-xl transition-colors hover:bg-gray-700"
          title="Emoji"
        >
          😀
        </button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Mensagem em ${room?.name ?? '...'}`}
          className="flex-1 rounded-xl border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
        />
        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          title="Enviar"
        >
          ➤
        </button>
      </div>
    </div>
  )
}

export default MessageInput
