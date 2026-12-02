<script setup lang="ts">
import { ImportIcon, PlusIcon, CompassIcon } from '@modrinth/assets'
import { inject, onMounted, onUnmounted, ref } from 'vue'

import logo from '@/kirieshka/icon.png'
import { tr } from '@/kirieshka/locale'

const showCreationModal = inject<() => void>('showCreationModal')
const showImportModal = inject<() => void>('showImportModal')

const emit = defineEmits<{
	skip: []
}>()

const offline = ref(!navigator.onLine)


function handleOffline() {
	offline.value = true
}

function handleOnline() {
	offline.value = false
}

function handleQuickCreate(event: KeyboardEvent) {
	const target = event.target as HTMLElement | null
	if (
		event.key.toLowerCase() !== 'n' ||
		event.repeat ||
		event.metaKey ||
		event.ctrlKey ||
		event.altKey ||
		target?.isContentEditable ||
		['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')
	) {
		return
	}

	if (!offline.value) {
		event.preventDefault()
		showCreationModal?.()
	}
}

onMounted(() => {
	window.addEventListener('offline', handleOffline)
	window.addEventListener('online', handleOnline)
	window.addEventListener('keydown', handleQuickCreate)
})

onUnmounted(() => {
	window.removeEventListener('offline', handleOffline)
	window.removeEventListener('online', handleOnline)
	window.removeEventListener('keydown', handleQuickCreate)
})
</script>
<template>
  <main class="kg-welcome">
    <section class="kg-welcome-hero kg-glass">
      <div class="kg-welcome-copy">
        <span class="kg-eyebrow">KIRIESHKA LAUNCHER / JAVA EDITION</span>
        <h1>{{ tr('Твой Minecraft.','Your Minecraft.') }}<br/><span>{{ tr('Твои правила.','Your rules.') }}</span></h1>
        <p>{{ tr('Создай свою сборку или перенеси существующую. Все моды, миры и настройки — в одном месте.','Create an instance or import an existing one. Your mods, worlds and settings in one place.') }}</p>
        <div class="kg-control-row"><button class="kg-control kg-primary" type="button" :disabled="offline" @click="showCreationModal?.()"><PlusIcon />{{ tr('Создать сборку','Create instance') }}</button><button class="kg-control" type="button" :disabled="offline" @click="showImportModal?.()"><ImportIcon />{{ tr('Импортировать','Import') }}</button></div>
        <div class="kg-welcome-hint"><kbd>N</kbd> {{ tr('Быстрое создание сборки','Quick create') }}</div>
      </div>
      <div class="kg-welcome-art" aria-hidden="true"><div class="kg-orbit kg-orbit-a"></div><div class="kg-orbit kg-orbit-b"></div><img :src="logo" alt=""/></div>
    </section>
    <div class="kg-welcome-bottom"><RouterLink to="/browse/modpack" class="kg-glass kg-welcome-link"><CompassIcon /><div><strong>{{ tr('Найти сборку','Explore modpacks') }}</strong><span>{{ tr('Открыть каталог Modrinth','Browse the Modrinth catalog') }}</span></div><span aria-hidden="true">↗</span></RouterLink><button class="kg-control kg-skip" type="button" @click="emit('skip')">{{ tr('Перейти в библиотеку','Go to library') }} →</button></div>
  </main>
</template>
