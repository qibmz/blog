import { createError } from 'h3'
import { isChatEnabled } from '../utils/features'

function isChatScopedApiPath(path: string): boolean {
  if (path.startsWith('/api/chats')) return true
  if (path === '/api/uploads/presign' || path.startsWith('/api/uploads/presign')) return true
  if (path === '/api/models' || path.startsWith('/api/models')) return true
  return false
}

export default defineEventHandler((event) => {
  const path = event.path || ''
  if (!isChatScopedApiPath(path)) return

  if (!isChatEnabled()) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  }
})
