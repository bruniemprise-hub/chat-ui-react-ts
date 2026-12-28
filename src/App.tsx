import React from 'react'
import Sidebar    from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import { useSimulatedSocket } from './hooks/useSimulatedSocket'

const App: React.FC = () => {
  useSimulatedSocket()

  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <Sidebar />
      <ChatWindow />
    </div>
  )
}

export default App
