import { computed } from 'vue'
import i18n from '@/i18n.config'
export const russian = computed(() => i18n.global.locale.value.startsWith('ru'))
export function tr(ru: string, en: string) { return russian.value ? ru : en }
