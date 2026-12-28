import { useEffect, useRef } from 'react'
import useChatStore from '../store/useChatStore'
import { BOT_USERS, BOT_RESPONSES } from '../data/chat.config'

export function useSimulatedSocket() {
  const addBotMessage = useChatStore((s) => s.addBotMessage)
  const setTyping     = useChatStore((s) => s.setTyping)
  const messages      = useChatStore((s) => s.messages)
  const prevLenRef    = useRef(messages.length)

  useEffect(() => {
    const current = messages.length
    const prev    = prevLenRef.current
    prevLenRef.current = current

    if (current <= prev) return

    const lastMsg = messages[current - 1]
    if (!lastMsg || lastMsg.userId !== 'me') return

    const roomId = lastMsg.roomId
    const bot    = BOT_USERS[Math.floor(Math.random() * BOT_USERS.length)]
    const pool   = BOT_RESPONSES[roomId] ?? BOT_RESPONSES['general']
    const text   = pool[Math.floor(Math.random() * pool.length)]

    const typingDelay  = 800 + Math.random() * 1200
    const messageDelay = typingDelay + 1000 + Math.random() * 1000

    const t1 = setTimeout(() => setTyping(roomId, true),  typingDelay)
    const t2 = setTimeout(() => {
      setTyping(roomId, false)
      addBotMessage({
        id:        `bot-${Date.now()}`,
        roomId,
        userId:    bot.id,
        username:  bot.username,
        avatar:    bot.avatar,
        text,
        timestamp: Date.now(),
      })
    }, messageDelay)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [messages, addBotMessage, setTyping])
}
