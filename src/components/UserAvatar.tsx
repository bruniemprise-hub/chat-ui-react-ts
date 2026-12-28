import React from 'react'

interface UserAvatarProps {
  initials: string
  online?:  boolean
  size?:    'sm' | 'md'
}

const colors: Record<string, string> = {
  VC: 'bg-blue-600',
  BA: 'bg-purple-600',
  BC: 'bg-green-600',
  BM: 'bg-orange-600',
}

const UserAvatar: React.FC<UserAvatarProps> = ({
  initials,
  online = false,
  size = 'md',
}) => {
  const dim   = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm'
  const color = colors[initials] ?? 'bg-gray-600'

  return (
    <div className="relative inline-flex flex-shrink-0">
      <div
        className={`${dim} ${color} flex items-center justify-center rounded-full font-bold text-white`}
      >
        {initials}
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-gray-900 bg-green-400" />
      )}
    </div>
  )
}

export default UserAvatar
