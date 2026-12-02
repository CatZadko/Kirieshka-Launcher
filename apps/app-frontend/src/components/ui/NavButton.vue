<template>
	<component
		:is="isLink ? RouterLink : 'button'"
		:to="isLink ? to : undefined"
		v-bind="$attrs"
		:disabled="isLink ? undefined : disabled"
		:active-class="isLink && isSubpage ? '' : undefined"
		:class="{
			'router-link-active': isPrimary && isPrimary(route),
			'subpage-active': isSubpage && isSubpage(route),
			disabled: disabled,
		}"
		class="nav-button"
		@click="onClick"
	>
		<slot />
	</component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

type RouteFunction = (route: RouteLocationNormalizedLoaded) => boolean

const props = withDefaults(
	defineProps<{
		to: (() => void) | string
		isPrimary?: RouteFunction
		isSubpage?: RouteFunction
		highlightOverride?: boolean
		disabled?: boolean
	}>(),
	{
		disabled: false,
	},
)

const isLink = computed(() => typeof props.to === 'string')

function onClick() {
	if (typeof props.to === 'function') {
		props.to()
	}
}

defineOptions({
	inheritAttrs: false,
})
</script>

<style scoped>
.nav-button { position:relative; isolation:isolate; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:4px; width:100%; min-height:42px; padding:6px 2px; color:var(--kg-muted,#9ba7ba); border:1px solid transparent; border-radius:14px; cursor:pointer; background:transparent; transition:background .18s, color .18s, transform .18s; }
.nav-button :deep(svg) { width:21px; height:21px; flex-shrink:0; }
.nav-button:hover { color:var(--kg-text,#fff); background:#ffffff0b; }
.nav-button:active { transform:scale(.96); }
.nav-button.router-link-active, .nav-button.subpage-active { color:var(--kg-accent,#70a7ff); background:linear-gradient(145deg,color-mix(in srgb,var(--kg-accent,#70a7ff) 24%,transparent),#ffffff04); border-color:color-mix(in srgb,var(--kg-accent,#70a7ff) 38%,transparent); box-shadow:inset 0 1px 0 #ffffff28, 0 3px 12px #0002; }
.nav-button.router-link-active::after { content:''; position:absolute; left:0; top:25%; bottom:25%; width:2px; border-radius:3px; background:var(--kg-accent,#70a7ff); }
.nav-button:disabled { opacity:.45; cursor:not-allowed; }
</style>
