import React, { useEffect, useRef } from 'react'
import useChatStore from '../store/useChatStore'
import MessageBubble   from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import MessageInput    from './MessageInput'

const ChatWindow: React.FC = () => {
  const messages      = useChatStore((s) => s.messages)
  const currentRoomId = useChatStore((s) => s.currentRoomId)
  const currentUser   = useChatStore((s) => s.currentUser)
  const typingRooms   = useChatStore((s) => s.typingRooms)
  const rooms         = useChatStore((s) => s.rooms)
  const bottomRef     = useRef<HTMLDivElement>(null)

  const roomMessages = messages.filter((m) => m.roomId === currentRoomId)
  const isTyping     = typingRooms[currentRoomId] ?? false
  const room         = rooms.find((r) => r.id === currentRoomId)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [roomMessages.length, isTyping])

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-800 px-5 py-4">
        <div>
          <h2 className="font-bold text-white">{room?.name ?? '#'}</h2>
          <p className="text-xs text-gray-400">{room?.description ?? ''}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4">
        {roomMessages.length === 0 && (
          <div className="flex h-full items-center justify-center text-gray-500">
            Nenhuma mensagem ainda. Diga oi!
          </div>
        )}
        {roomMessages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isOwn={msg.userId === currentUser.id}
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <MessageInput />
    </div>
  )
}

export default ChatWindow
