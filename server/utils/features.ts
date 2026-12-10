import { createError } from 'h3'

export function isChatEnabled(): boolean {
  return useRuntimeConfig().chatEnabled === true
}

export function isR2UploadEnabled(): boolean {
  return useRuntimeConfig().r2Enabled === true
}

/** Chat 关闭时对 API 返回 404，避免暴露功能入口 */
export function assertChatEnabled() {
  if (!isChatEnabled()) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  }
}

/** R2 关闭时拒绝新上传（历史消息中的公开 URL 仍可展示） */
export function assertR2UploadEnabled() {
  if (!isR2UploadEnabled()) {
    throw createError({ statusCode: 503, statusMessage: '图片上传已关闭' })
  }
}

/** OAuth 登录成功后的落点 */
export function postOAuthRedirectPath(): string {
  return isChatEnabled() ? '/chat' : '/'
}
