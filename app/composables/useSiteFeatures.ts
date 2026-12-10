/** 与 nuxt.config runtimeConfig.public.chatEnabled 一致 */
export function useChatEnabled() {
  const config = useRuntimeConfig()
  return computed(() => config.public.chatEnabled === true)
}
