<script setup>
import { computed, ref } from 'vue'
import { ImageIcon, SettingsIcon } from '@modrinth/assets'
import { injectSettingsActions } from '@/features/settings/settings-actions'
import { defaults, state, status, pickWallpaper } from './appearance.js'
import { tr } from './locale'
import { useRootBreadcrumb } from '@/shared/breadcrumbs'
useRootBreadcrumb({ slot:'root', id:'kirieshka-appearance', label:computed(() => tr('Внешний вид','Appearance')), visual:{type:'icon',component:SettingsIcon} })
const actions = injectSettingsActions()
const fileInput = ref(null)
const palettes = [
 ['midnight','Midnight','#101723','#70a7ff'], ['arctic','Arctic','#253b54','#b6ddff'], ['ocean','Ocean','#103647','#39c9f2'], ['emerald','Emerald','#153a30','#73e5b3'], ['light','Light','#dce5f0','#5084ca'], ['oled','OLED','#090909','#9ea7b8'], ['classic','Classic','#282b30','#8c9cae'],
]
const controls = computed(() => [
 {key:'blur', label:tr('Размытие стекла','Glass blur'), min:0,max:40,unit:'px'},
 {key:'alpha', label:tr('Непрозрачность','Opacity'), min:35,max:100,unit:'%'},
 {key:'radius', label:tr('Скругление','Corner radius'), min:6,max:26,unit:'px'},
 {key:'wallpaperShade', label:tr('Затемнение фона','Background dimming'), min:0,max:85,unit:'%'},
])
function selectTheme(p) { state.theme=p[0]; state.accent=p[3] }
function reset() { Object.assign(state,defaults); status.message='' }
</script>
<template>
  <main class="kg-appearance">
    <header class="kg-page-heading"><div><span class="kg-eyebrow">KIRIESHKA / {{ tr('ПЕРСОНАЛИЗАЦИЯ','PERSONALIZATION') }}</span><h1>{{ tr('Внешний вид','Appearance') }}</h1><p>{{ tr('Настрой стекло, цвета и фон под себя.','Make the glass, colors and background your own.') }}</p></div><button class="kg-control" type="button" @click="actions.openSettings()"><SettingsIcon />{{ tr('Все настройки','All settings') }}</button></header>
    <section class="kg-settings-section kg-glass"><h2>{{ tr('Темы','Themes') }}</h2><div class="kg-themes"><button v-for="p in palettes" :key="p[0]" type="button" class="kg-theme-option" :aria-pressed="state.theme===p[0]" :class="{selected:state.theme===p[0]}" @click="selectTheme(p)"><span class="kg-theme-thumb" :style="{'--thumb-bg':p[2],'--thumb-accent':p[3]}"><i></i><b></b><em></em></span><span>{{ p[1] }}</span></button></div></section>
    <div class="kg-settings-columns">
      <section class="kg-settings-section kg-glass"><h2>{{ tr('Материал','Material') }}</h2><label v-for="c in controls" :key="c.key" class="kg-range-row"><span>{{ c.label }}</span><output>{{ state[c.key] }} {{ c.unit }}</output><input v-model.number="state[c.key]" type="range" :min="c.min" :max="c.max" :style="{'--kg-fill':((state[c.key]-c.min)/(c.max-c.min)*100)+'%'}" /></label><label class="kg-setting-line"><span>{{ tr('Акцентный цвет','Accent color') }}</span><input v-model="state.accent" type="color" /></label><label class="kg-setting-line"><span>{{ tr('Облегчённый режим','Reduced effects') }}</span><input v-model="state.lite" type="checkbox" class="kg-switch" /></label></section>
      <section class="kg-settings-section kg-glass"><h2>{{ tr('Фон','Background') }}</h2><div class="kg-wallpaper-preview" :style="state.wallpaper ? {backgroundImage:`url('${state.wallpaper}')`} : {}"><div class="kg-preview-glass kg-glass"><span class="kg-eyebrow">KIRIESHKA</span><strong>Liquid Glass</strong><span class="kg-preview-button">{{ tr('Играть','Play') }}</span></div></div><input ref="fileInput" type="file" accept="image/png,image/jpeg,image/webp" class="kg-hidden-input" @change="pickWallpaper" /><div class="kg-control-row"><button class="kg-control" type="button" @click="fileInput?.click()"><ImageIcon />{{ tr('Выбрать фон','Choose image') }}</button><button class="kg-control" type="button" :disabled="!state.wallpaper" @click="state.wallpaper='';status.message=''">{{ tr('Убрать','Remove') }}</button></div><p v-if="status.message" role="status" class="kg-muted">{{ status.message }}</p><p class="kg-muted">PNG · JPEG · WebP · 25 MB</p></section>
    </div>
    <footer class="kg-settings-footer"><span>{{ tr('Настройки сохраняются автоматически.','Settings are saved automatically.') }}</span><button class="kg-control" type="button" @click="reset">{{ tr('Сбросить настройки','Reset appearance') }}</button></footer>
  </main>
</template>
