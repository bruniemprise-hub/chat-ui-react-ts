import React from 'react'
import type { Message } from '../store/useChatStore'
import UserAvatar from './UserAvatar'

interface MessageBubbleProps {
  message: Message
  isOwn:   boolean
}

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('pt-BR', {
    hour:   '2-digit',
    minute: '2-digit',
  })
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  if (isOwn) {
    return (
      <div className="flex flex-row-reverse items-end gap-2 px-4 py-1">
        <UserAvatar initials={message.avatar} online />
        <div className="flex max-w-xs flex-col items-end gap-1 lg:max-w-md">
          <div className="rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2 text-sm text-white shadow">
            {message.text}
          </div>
          <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-end gap-2 px-4 py-1">
      <UserAvatar initials={message.avatar} online />
      <div className="flex max-w-xs flex-col gap-1 lg:max-w-md">
        <span className="pl-1 text-xs font-semibold text-gray-400">{message.username}</span>
        <div className="rounded-2xl rounded-bl-sm bg-gray-800 px-4 py-2 text-sm text-gray-100 shadow">
          {message.text}
        </div>
        <span className="pl-1 text-xs text-gray-500">{formatTime(message.timestamp)}</span>
      </div>
    </div>
  )
}

export default MessageBubble
