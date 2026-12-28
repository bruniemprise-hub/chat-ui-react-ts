import { create } from 'zustand'
import {
  ROOMS,
  BOT_USERS,
  CURRENT_USER,
  INITIAL_MESSAGES,
} from '../data/chat.config'

export interface Message {
  id:        string
  roomId:    string
  userId:    string
  username:  string
  avatar:    string
  text:      string
  timestamp: number
}

export interface User {
  id:       string
  username: string
  avatar:   string
  online:   boolean
}

export interface Room {
  id:          string
  name:        string
  description: string
}

interface ChatState {
  rooms:         Room[]
  messages:      Message[]
  users:         User[]
  currentRoomId: string
  currentUser:   User
  typingRooms:   Record<string, boolean>
  unreadCounts:  Record<string, number>

  setCurrentRoom:  (roomId: string) => void
  sendMessage:     (text: string) => void
  addBotMessage:   (msg: Message) => void
  setTyping:       (roomId: string, value: boolean) => void
  incrementUnread: (roomId: string) => void
}

const useChatStore = create<ChatState>((set, get) => ({
  rooms:         ROOMS,
  messages:      INITIAL_MESSAGES,
  users:         [CURRENT_USER, ...BOT_USERS],
  currentRoomId: 'general',
  currentUser:   CURRENT_USER,
  typingRooms:   {},
  unreadCounts:  { general: 0, react: 1, devops: 1, random: 0 },

  setCurrentRoom: (roomId) => {
    set((state) => ({
      currentRoomId: roomId,
      unreadCounts: { ...state.unreadCounts, [roomId]: 0 },
    }))
  },

  sendMessage: (text) => {
    const { currentUser, currentRoomId } = get()
    const msg: Message = {
      id:        `msg-${Date.now()}`,
      roomId:    currentRoomId,
      userId:    currentUser.id,
      username:  currentUser.username,
      avatar:    currentUser.avatar,
      text,
      timestamp: Date.now(),
    }
    set((state) => ({ messages: [...state.messages, msg] }))
  },

  addBotMessage: (msg) => {
    set((state) => {
      const isCurrentRoom = state.currentRoomId === msg.roomId
      return {
        messages: [...state.messages, msg],
        unreadCounts: {
          ...state.unreadCounts,
          [msg.roomId]: isCurrentRoom
            ? state.unreadCounts[msg.roomId]
            : (state.unreadCounts[msg.roomId] ?? 0) + 1,
        },
      }
    })
  },

  setTyping: (roomId, value) => {
    set((state) => ({
      typingRooms: { ...state.typingRooms, [roomId]: value },
    }))
  },

  incrementUnread: (roomId) => {
    set((state) => ({
      unreadCounts: {
        ...state.unreadCounts,
        [roomId]: (state.unreadCounts[roomId] ?? 0) + 1,
      },
    }))
  },
}))

export default useChatStore
