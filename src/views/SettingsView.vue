<template>
  <div class="min-h-screen bg-[var(--bg)]">
    <div class="max-w-[680px] mx-auto px-6 py-10 pb-20">

      <!-- Top bar -->
      <div class="flex items-center gap-3 mb-9">
        <RouterLink
          to="/dashboard"
          class="w-8 h-8 rounded-full border border-[var(--border)] bg-[var(--surface)] grid place-items-center text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
        >
          <ArrowLeft :size="18" />
        </RouterLink>
        <h1 class="text-[22px] font-bold tracking-tight">Impostazioni</h1>
      </div>

      <!-- Profilo -->
      <section class="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] mb-5 overflow-hidden">
        <div class="px-5 pt-[18px] pb-0">
          <h2 class="text-[15px] font-semibold">Profilo</h2>
          <p class="text-xs text-[var(--muted)]">Le tue informazioni personali</p>
        </div>
        <div class="px-5 pb-5 pt-4">
          <div class="flex items-center gap-3.5 mb-5">
            <div class="w-12 h-12 rounded-full bg-[var(--accent)] grid place-items-center text-white text-xl font-bold shrink-0">
              {{ initials }}
            </div>
            <div>
              <div class="font-semibold text-[15px]">{{ name || '—' }}</div>
              <div class="text-[13px] text-[var(--muted)]">{{ email }}</div>
            </div>
            <button class="ml-auto text-[13px] px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--hover)] transition-colors">
              Cambia foto
            </button>
          </div>
          <div class="flex gap-3">
            <div class="flex-1 flex flex-col gap-1">
              <label class="text-xs font-medium text-[var(--fg-secondary)]">Nome</label>
              <input v-model="name" type="text" class="w-full px-3 py-2 text-sm rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] outline-none focus:border-[var(--accent)] transition-colors" />
            </div>
            <div class="flex-1 flex flex-col gap-1">
              <label class="text-xs font-medium text-[var(--fg-secondary)]">Email</label>
              <input v-model="email" type="email" class="w-full px-3 py-2 text-sm rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] outline-none focus:border-[var(--accent)] transition-colors" />
            </div>
          </div>
        </div>
      </section>

      <!-- Aspetto -->
      <section class="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] mb-5 overflow-hidden">
        <div class="px-5 pt-[18px] pb-0">
          <h2 class="text-[15px] font-semibold">Aspetto</h2>
          <p class="text-xs text-[var(--muted)]">Tema e personalizzazione visiva</p>
        </div>
        <div class="px-5 pb-5 pt-2">
          <div class="flex items-center justify-between py-3 border-b border-[var(--border)]">
            <div>
              <div class="text-sm">Tema scuro</div>
              <div class="text-xs text-[var(--muted)]">Passa tra tema scuro e chiaro</div>
            </div>
            <BaseToggle :model-value="isDark" @update:model-value="toggleTheme" />
          </div>
          <div class="py-3 border-b border-[var(--border)]">
            <div class="text-sm mb-1">Colore accento</div>
            <div class="text-xs text-[var(--muted)] mb-3">Scegli il colore primario dell'interfaccia</div>
            <div class="flex gap-2">
              <button
                v-for="color in ACCENT_COLORS"
                :key="color"
                :style="{ background: color }"
                :class="[
                  'w-7 h-7 rounded-full border-2 transition-colors cursor-pointer',
                  currentAccent() === color ? 'border-[var(--fg)]' : 'border-transparent hover:border-[var(--muted)]',
                ]"
                @click="setAccent(color)"
              />
            </div>
          </div>
          <div class="flex items-center justify-between py-3">
            <div>
              <div class="text-sm">Dimensione testo</div>
              <div class="text-xs text-[var(--muted)]">Regola la dimensione del contenuto</div>
            </div>
            <select
              v-model="fontSize"
              class="px-2.5 py-1.5 text-[13px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] outline-none focus:border-[var(--accent)]"
            >
              <option value="14">Piccolo</option>
              <option value="15">Normale</option>
              <option value="17">Grande</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Notifiche -->
      <section class="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] mb-5 overflow-hidden">
        <div class="px-5 pt-[18px] pb-0">
          <h2 class="text-[15px] font-semibold">Notifiche</h2>
          <p class="text-xs text-[var(--muted)]">Gestisci le preferenze di notifica</p>
        </div>
        <div class="px-5 pb-5 pt-2">
          <div v-for="item in notifItems" :key="item.key" class="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-0">
            <div>
              <div class="text-sm">{{ item.label }}</div>
              <div class="text-xs text-[var(--muted)]">{{ item.desc }}</div>
            </div>
            <BaseToggle
              :model-value="notifValues[item.key]"
              @update:model-value="v => setNotif(item.key, v)"
            />
          </div>
        </div>
      </section>

      <!-- Integrazioni -->
      <section class="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] mb-5 overflow-hidden">
        <div class="px-5 pt-[18px] pb-0">
          <h2 class="text-[15px] font-semibold">Integrazioni</h2>
          <p class="text-xs text-[var(--muted)]">Connetti MyPrompt ai tuoi strumenti</p>
        </div>
        <div class="px-5 pb-5 pt-2">
          <div class="flex items-center justify-between py-3 border-b border-[var(--border)]">
            <div>
              <div class="text-sm">Estensione browser</div>
              <div class="text-xs text-[var(--muted)]">Collegata — Chrome 125+</div>
            </div>
            <span class="text-xs text-[var(--success)] font-medium">Attiva</span>
          </div>
          <div class="flex items-center justify-between py-3">
            <div>
              <div class="text-sm">API Key</div>
              <div class="text-xs text-[var(--muted)]">Per integrazioni custom e automazioni</div>
            </div>
            <button class="text-[13px] px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--hover)] transition-colors">
              Gestisci
            </button>
          </div>
        </div>
      </section>

      <!-- Zona pericolo -->
      <section class="bg-[var(--surface)] border border-[var(--danger)] rounded-[var(--radius)] mb-5 overflow-hidden">
        <div class="px-5 pt-[18px] pb-0">
          <h2 class="text-[15px] font-semibold text-[var(--danger)]">Zona pericolo</h2>
          <p class="text-xs text-[var(--muted)]">Azioni irreversibili — fai attenzione</p>
        </div>
        <div class="px-5 pb-5 pt-2">
          <div class="flex items-center justify-between py-3 border-b border-[var(--border)]">
            <div>
              <div class="text-sm">Esporta dati</div>
              <div class="text-xs text-[var(--muted)]">Scarica tutti i tuoi prompt e le impostazioni</div>
            </div>
            <button class="text-[13px] px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--hover)] transition-colors">
              Esporta
            </button>
          </div>
          <div class="flex items-center justify-between py-3">
            <div>
              <div class="text-sm">Elimina account</div>
              <div class="text-xs text-[var(--muted)]">Cancella definitivamente account e dati</div>
            </div>
            <button
              class="text-[13px] px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--danger)] text-[var(--danger)] hover:bg-[var(--danger-bg)] transition-colors"
              @click="handleDeleteAccount"
            >
              Elimina
            </button>
          </div>
        </div>
      </section>

      <!-- Save bar -->
      <div
        v-if="isDirty || saveSuccess"
        class="sticky bottom-0 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] px-5 py-3.5 flex items-center justify-between mt-8"
      >
        <span :class="['text-[13px] flex items-center gap-1.5', saveSuccess ? 'text-[var(--success)]' : 'text-[var(--muted)]']">
          <Check v-if="saveSuccess" :size="14" class="shrink-0" />
          {{ saveSuccess ? 'Modifiche salvate' : 'Hai modifiche non salvate' }}
        </span>
        <BaseButton v-if="isDirty" variant="primary" :loading="saving" @click="save">
          Salva modifiche
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Check } from '@lucide/vue'
import BaseToggle from '@/components/ui/BaseToggle.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useSettings } from '@/composables/settings/useSettings'

const router = useRouter()

const {
  name, email,
  notifPush, notifEmail, notifSounds, fontSize,
  saving, saveSuccess, isDirty,
  initials,
  isDark, toggleTheme, setAccent, currentAccent, ACCENT_COLORS,
  save, deleteAccount,
} = useSettings()

const notifValues = computed(() => ({
  notifPush: notifPush.value,
  notifEmail: notifEmail.value,
  notifSounds: notifSounds.value,
}))

type NotifKey = 'notifPush' | 'notifEmail' | 'notifSounds'

function setNotif(key: NotifKey, val: boolean) {
  if (key === 'notifPush') notifPush.value = val
  else if (key === 'notifEmail') notifEmail.value = val
  else notifSounds.value = val
}

const notifItems = [
  { key: 'notifPush'   as const, label: 'Notifiche push',    desc: 'Ricevi aggiornamenti sulle novità' },
  { key: 'notifEmail'  as const, label: 'Email settimanali', desc: 'Riepilogo dei prompt più usati' },
  { key: 'notifSounds' as const, label: 'Suoni',             desc: 'Effetti sonori per azioni principali' },
]

async function handleDeleteAccount() {
  if (!confirm('Eliminare definitivamente il tuo account e tutti i dati? Questa azione è irreversibile.')) return
  await deleteAccount()
  router.push('/login')
}
</script>
