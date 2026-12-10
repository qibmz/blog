import { describe, it, expect, vi, beforeEach } from 'vitest'

describe('server/utils/features', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('postOAuthRedirectPath returns /chat when chat enabled', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({ chatEnabled: true, r2Enabled: false }))
    const { postOAuthRedirectPath } = await import('../features')
    expect(postOAuthRedirectPath()).toBe('/chat')
  })

  it('postOAuthRedirectPath returns / when chat disabled', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({ chatEnabled: false, r2Enabled: false }))
    const { postOAuthRedirectPath } = await import('../features')
    expect(postOAuthRedirectPath()).toBe('/')
  })

  it('assertR2UploadEnabled throws 503 when R2 disabled', async () => {
    vi.stubGlobal('useRuntimeConfig', () => ({ chatEnabled: true, r2Enabled: false }))
    const { assertR2UploadEnabled } = await import('../features')
    try {
      assertR2UploadEnabled()
      expect.unreachable('should throw')
    } catch (error) {
      expect(error).toMatchObject({
        statusCode: 503,
        statusMessage: '图片上传已关闭'
      })
    }
  })
})
