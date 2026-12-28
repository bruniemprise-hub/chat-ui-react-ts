import React from 'react'
import UserAvatar from './UserAvatar'

const TypingIndicator: React.FC = () => (
  <div className="flex items-end gap-2 px-4 py-1">
    <UserAvatar initials="BA" size="sm" online />
    <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-gray-800 px-4 py-3">
      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:0ms]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]" />
    </div>
  </div>
)

export default TypingIndicator
