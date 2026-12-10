<script setup lang="ts">
const route = useRoute()
const chatEnabled = useChatEnabled()

const items = computed(() => {
  const nav = [{
    label: '首页',
    to: '/',
    active: route.path === '/'
  }, {
    label: '备忘录',
    to: '/docs/getting-started',
    active: route.path.startsWith('/docs')
  }, {
    label: '博客',
    to: '/blog'
  }, {
    label: 'Demos',
    to: '/playground',
    active: route.path.startsWith('/playground')
  }, {
    label: '关于我',
    to: '/about-us'
  }]

  if (chatEnabled.value) {
    nav.splice(3, 0, {
      label: 'AI Chat',
      to: '/chat',
      active: route.path.startsWith('/chat')
    })
  }

  return nav
})
</script>

<template>
  <UHeader>
    <template #left>
      <NuxtLink
        to="/"
        class="flex items-center space-x-2"
      >
        <NuxtImg
          src="/image/logo.png"
          alt="qibmz logo"
          width="40"
          height="40"
          class="rounded-lg shadow-sm transition-opacity duration-200 hover:opacity-90"
        />
        <span class="text-xl font-bold text-gray-800 dark:text-white">qibmz</span>
      </NuxtLink>
    </template>

    <UNavigationMenu
      :items="items"
      variant="link"
    />

    <template #right>
      <UContentSearchButton
        :collapsed="false"
        class="hidden lg:inline-flex"
      />
      <UColorModeButton />
      <UButton
        icon="i-lucide-github"
        color="neutral"
        variant="ghost"
        to="https://github.com/qibmz"
        target="_blank"
        aria-label="GitHub"
      />
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
      <USeparator class="my-6" />
      <UContentSearchButton
        :collapsed="false"
        class="w-full"
      />
    </template>
  </UHeader>
</template>
