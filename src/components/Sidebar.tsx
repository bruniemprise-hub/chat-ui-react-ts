import React from 'react'
import useChatStore from '../store/useChatStore'
import UserAvatar from './UserAvatar'

const Sidebar: React.FC = () => {
  const rooms         = useChatStore((s) => s.rooms)
  const users         = useChatStore((s) => s.users)
  const currentRoomId = useChatStore((s) => s.currentRoomId)
  const unreadCounts  = useChatStore((s) => s.unreadCounts)
  const setCurrentRoom = useChatStore((s) => s.setCurrentRoom)

  const onlineUsers  = users.filter((u) => u.online)
  const offlineUsers = users.filter((u) => !u.online)

  return (
    <aside className="flex w-64 flex-shrink-0 flex-col border-r border-gray-800 bg-gray-900">
      {/* Brand */}
      <div className="flex items-center gap-2 border-b border-gray-800 px-4 py-4">
        <span className="text-2xl">💬</span>
        <span className="text-lg font-bold text-white">DevChat</span>
      </div>

      {/* Rooms */}
      <div className="flex-1 overflow-y-auto p-3">
        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Canais
        </p>
        <ul className="space-y-0.5">
          {rooms.map((room) => {
            const isActive = room.id === currentRoomId
            const unread   = unreadCounts[room.id] ?? 0
            return (
              <li key={room.id}>
                <button
                  onClick={() => setCurrentRoom(room.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    isActive
                      ? 'bg-blue-600 font-semibold text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span>{room.name}</span>
                  {unread > 0 && !isActive && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-500 px-1 text-xs font-bold text-white">
                      {unread}
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        {/* Online users */}
        <p className="mb-2 mt-6 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Online — {onlineUsers.length}
        </p>
        <ul className="space-y-1">
          {onlineUsers.map((u) => (
            <li key={u.id} className="flex items-center gap-2 rounded-lg px-3 py-1.5">
              <UserAvatar initials={u.avatar} size="sm" online />
              <span className="text-sm text-gray-300">{u.username}</span>
            </li>
          ))}
        </ul>

        {/* Offline users */}
        {offlineUsers.length > 0 && (
          <>
            <p className="mb-2 mt-4 px-2 text-xs font-semibold uppercase tracking-wider text-gray-600">
              Offline — {offlineUsers.length}
            </p>
            <ul className="space-y-1">
              {offlineUsers.map((u) => (
                <li key={u.id} className="flex items-center gap-2 rounded-lg px-3 py-1.5 opacity-50">
                  <UserAvatar initials={u.avatar} size="sm" />
                  <span className="text-sm text-gray-400">{u.username}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
