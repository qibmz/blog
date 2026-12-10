export default defineNuxtRouteMiddleware((to) => {
  const config = useRuntimeConfig()
  if (config.public.chatEnabled === true) return

  if (to.path === '/login' || to.path === '/chat' || to.path.startsWith('/chat/')) {
    return navigateTo('/')
  }
})
