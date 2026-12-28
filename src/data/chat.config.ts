export const ROOMS = [
  { id: 'general',  name: '# general',   description: 'Chat geral da comunidade' },
  { id: 'react',    name: '# react',      description: 'Duvidas sobre React e TypeScript' },
  { id: 'devops',   name: '# devops',     description: 'CI/CD, Docker, Cloud' },
  { id: 'random',   name: '# random',     description: 'Assuntos aleatorios' },
]

export const BOT_USERS = [
  { id: 'bot1', username: 'BotAna',    avatar: 'BA', online: true  },
  { id: 'bot2', username: 'BotCarlos', avatar: 'BC', online: true  },
  { id: 'bot3', username: 'BotMaria',  avatar: 'BM', online: false },
]

export const CURRENT_USER = {
  id: 'me',
  username: 'Voce',
  avatar: 'VC',
  online: true,
}

export const BOT_RESPONSES: Record<string, string[]> = {
  general: [
    'Olá! Como posso ajudar?',
    'Bem-vindo ao canal geral!',
    'Interessante ponto de vista!',
    'Concordo completamente.',
    'Vou pensar nisso.',
  ],
  react: [
    'Já tentou usar useCallback aqui?',
    'O React Query resolve isso facilmente.',
    'Zustand é incrível para estado global!',
    'Lembra de adicionar as dependências no useEffect.',
    'TypeScript + React é a melhor combinação.',
  ],
  devops: [
    'Já verificou os logs do container?',
    'Tente rodar docker compose down e up novamente.',
    'CI/CD com GitHub Actions é bem simples.',
    'Kubernetes resolve esse problema de escala.',
    'Monitore as métricas com Grafana.',
  ],
  random: [
    'Haha, que história!',
    'Nunca pensei nisso dessa forma.',
    'Off-topic mas adorei!',
    'Alguém mais viu aquele filme?',
    'Final de semana chegando!',
  ],
}

export const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    roomId: 'general',
    userId: 'bot1',
    username: 'BotAna',
    avatar: 'BA',
    text: 'Bom dia a todos!',
    timestamp: Date.now() - 1000 * 60 * 10,
  },
  {
    id: 'msg-2',
    roomId: 'general',
    userId: 'bot2',
    username: 'BotCarlos',
    avatar: 'BC',
    text: 'Oi Ana! Tudo bem?',
    timestamp: Date.now() - 1000 * 60 * 8,
  },
  {
    id: 'msg-3',
    roomId: 'react',
    userId: 'bot2',
    username: 'BotCarlos',
    avatar: 'BC',
    text: 'Alguem esta usando Zustand? Adorei!',
    timestamp: Date.now() - 1000 * 60 * 5,
  },
  {
    id: 'msg-4',
    roomId: 'devops',
    userId: 'bot1',
    username: 'BotAna',
    avatar: 'BA',
    text: 'Pipeline rodando com sucesso hoje.',
    timestamp: Date.now() - 1000 * 60 * 3,
  },
]
