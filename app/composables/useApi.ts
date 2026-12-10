import { normalizeError } from '~/utils/error'

let _api: ReturnType<typeof $fetch.create> | null = null

function getApi() {
  if (_api) return _api

  const nuxtApp = useNuxtApp()

  _api = $fetch.create({
    async onResponseError({ response, options }) {
      if (import.meta.server) {
        throw Object.assign(new Error(normalizeError(response._data)), {
          statusCode: response.status
        })
      }

      // 401 → 跳转登录（skipAuthRedirect 可跳过）
      if (response.status === 401) {
        if (options.skipAuthRedirect) {
          throw Object.assign(new Error(normalizeError(response._data)), {
            statusCode: 401
          })
        }
        const chatEnabled = useRuntimeConfig().public.chatEnabled === true
        await nuxtApp.runWithContext(() => navigateTo(chatEnabled ? '/login' : '/'))
        return
      }

      // 其他错误 → toast + 透传
      const message = normalizeError(response._data)
      nuxtApp.runWithContext(() => {
        useToast().add({
          title: '请求失败',
          description: message,
          color: 'error',
          icon: 'i-lucide-alert-circle',
          duration: 6000
        })
      })

      throw Object.assign(new Error(message), { statusCode: response.status })
    }
  })

  return _api
}

/**
 * 带统一错误拦截的 API composable，签名和 useFetch 一致。
 * - 401 自动跳转 /login（传 skipAuthRedirect: true 可跳过，仅透传错误）
 * - 其他 4xx/5xx 弹出 toast 并透传错误
 *
 * 工厂函数返回值会与调用方 options 合并；skipAuthRedirect 会留在 fetchOptions
 * 并传给 $fetch，无需在这里解构再回填。
 */
export const useAPI = createUseFetch(() => ({
  $fetch: getApi() as typeof $fetch
}))
