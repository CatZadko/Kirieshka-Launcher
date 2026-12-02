import { reactive, watch, onMounted, onUnmounted } from 'vue'
import './kirieshka-glass.css'
export const defaults = { theme: 'midnight', blur: 20, alpha: 64, radius: 18, accent: '#70a7ff', lite: false, wallpaper: '', wallpaperShade: 42 }
export const themes = ['midnight','arctic','ocean','emerald','light','oled','classic']
let saved = {}
try { saved = JSON.parse(localStorage.getItem('kirieshka.appearance.v1') || '{}') || {} } catch {}
const clamp = (v, min, max, fallback) => Number.isFinite(Number(v)) ? Math.max(min, Math.min(max, Number(v))) : fallback
export const state = reactive({ ...defaults, theme: themes.includes(saved.theme) ? saved.theme : defaults.theme, blur: clamp(saved.blur,0,40,20), alpha: clamp(saved.alpha,35,100,64), radius: clamp(saved.radius,6,26,18), accent: /^#[0-9a-f]{6}$/i.test(saved.accent || '') ? saved.accent : defaults.accent, lite: saved.lite === true, wallpaper: typeof saved.wallpaper === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(saved.wallpaper) ? saved.wallpaper : '', wallpaperShade: clamp(saved.wallpaperShade,0,85,42) })
watch(state, () => {
  const root = document.documentElement
  root.style.setProperty('--kg-wallpaper',state.wallpaper ? `url("${state.wallpaper}")` : 'none')
  root.style.setProperty('--kg-shade',String(state.wallpaperShade/100))
  root.dataset.kg = state.theme
  root.dataset.kgLite = String(state.lite)
  for (const [k,v] of Object.entries({blur: `${state.blur}px`, alpha: state.alpha/100, radius: `${state.radius}px`, accent: state.accent})) root.style.setProperty(`--kg-${k}`,String(v))
  try { localStorage.setItem('kirieshka.appearance.v1',JSON.stringify(state)) } catch {}
}, { immediate:true })
export const status = reactive({message:''})
export async function pickWallpaper(event) {
  const file=event.target.files?.[0]; if(!file) return
  status.message=''
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>25*1024*1024){status.message='Выбери PNG, JPEG или WebP до 25 МБ.';return}
  let bitmap
  try {
    bitmap=await createImageBitmap(file)
    const scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
    let data=canvas.toDataURL('image/jpeg',.84);if(data.length>1800000)data=canvas.toDataURL('image/jpeg',.58);if(data.length>1800000)throw Error('Изображение слишком большое')
    const candidate={...state,wallpaper:data};localStorage.setItem('kirieshka.appearance.v1',JSON.stringify(candidate));state.wallpaper=data;status.message='Фон сохранён.'
  } catch(e) {status.message='Не удалось сохранить фон: '+e.message} finally {bitmap?.close();event.target.value=''}
}
let frame = 0
let pointer = null
function onPointer(e) {
  if (state.lite || state.theme === 'classic' || document.hidden) return
  pointer = [e.clientX,e.clientY]
  if (frame) return
  frame = requestAnimationFrame(() => { frame = 0; if (!pointer) return; const root = document.documentElement; root.style.setProperty('--kg-x',`${100*pointer[0]/Math.max(1,innerWidth)}%`); root.style.setProperty('--kg-y',`${100*pointer[1]/Math.max(1,innerHeight)}%`) })
}
export function useGlassPointer() {
  onMounted(() => window.addEventListener('pointermove',onPointer,{passive:true}))
  onUnmounted(() => { window.removeEventListener('pointermove',onPointer); cancelAnimationFrame(frame) })
}
