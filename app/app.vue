<template>
  <div class="bg-zinc-900 min-h-screen">
    <!-- Preview Badge -->
    <div v-if="isPreview" class="text-center py-2 bg-yellow-500">
      <span class="text-white text-xs font-bold uppercase">Preview Mode</span>
    </div>

    <!-- Loading State until hydrated -->
    <div v-if="!isHydrated" class="max-w-xl mx-auto px-4 py-8">
      <div class="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 animate-pulse">
        <div class="bg-white px-4 py-4 shadow-md">
          <h1 class="text-[18px] md:text-3xl font-black tracking-tight text-gray-900 text-center">
            <span>Rein's</span> ABRISSBIRNE {{ calendarYear }}
          </h1>
        </div>
        <div class="border-b-2 border-dashed border-gray-300 w-full"></div>
        <div class="aspect-video bg-gray-200"></div>
        <div class="p-6 bg-white border-t border-gray-100">
          <div class="h-6 bg-gray-200 rounded w-3/4 mx-auto mb-6"></div>
          <div class="h-14 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>

    <!-- Main Content (only after hydration) -->
    <div v-else class="max-w-xl mx-auto px-4 py-8">
      
      <!-- Kalenderblatt Container -->
      <div class="calendar-container relative">
        
        <!-- Nächstes Blatt (sichtbar darunter) -->
        <div 
          v-if="currentDay < maxDay"
          class="next-sheet-visible"
        >
          <div class="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
            <!-- Next sheet header -->
            <div class="bg-white px-4 py-4 shadow-md">
              <h1 class="text-[18px] md:text-3xl font-black tracking-tight text-gray-900 text-center">
                <span>Rein's</span> ABRISSBIRNE {{ calendarYear }}
              </h1>
            </div>
            <div class="border-b-2 border-dashed border-gray-300 w-full"></div>
            <div class="relative">
              <img 
                :src="`${imagePath}/${calendarYear === 2026 ? currentDay + 1 : currentDay}.jpg`"
                :alt="`Bild des Tages ${currentDay + 1}`" 
                class="w-full h-auto"
                @error="handleImageError"
              >

            </div>
          </div>
        </div>

        <!-- Card Container (Current Day - on top) -->
        <div 
          ref="currentSheet"
          :class="['current-sheet bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200', tearAnimation]"
        >
          
          <!-- Fixed Header with Title (NOT part of animation) -->
          <div class="bg-white px-4 py-4 shadow-md relative z-10">
            <h1 class="text-[18px] md:text-3xl font-black tracking-tight text-gray-900 text-center">
              <span>Rein's</span> ABRISSBIRNE {{ calendarYear }}
            </h1>
          </div>
          
          <!-- Dashed tear line (full width) -->
          <div class="border-b-2 border-dashed border-gray-300 w-full"></div>

          <!-- Image with Stamp -->
            <div class="relative">
              <!-- Cover Image -->
              <template v-if="currentDay === 1">
                <img 
                  :src="`${imagePath}/index.png`" 
                  :alt="`Abriss-Kalender ${calendarYear} Cover`" 
                  class="w-full h-auto"
                >
              </template>
              <!-- Regular Day Image -->
              <template v-else>
                <img 
                  :src="`${imagePath}/${calendarYear === 2026 ? currentDay : currentDay - 1}.jpg`" 
                  :alt="`Bild des Tages ${currentDay}`" 
                  class="w-full h-auto"
                  @error="handleImageError"
                >

              </template>
            </div>

            <!-- Bottom Area -->
            <div class="p-6 bg-white border-t border-gray-100">
              <!-- Date Display -->
              <div class="text-center mb-6">
                <p v-if="dayData.description" class="text-gray-600 text-xl mt-2">{{ dayData.description }}</p>
            </div>

            <!-- Abreiß-Button -->
            <button 
              class="w-full py-4 bg-gray-700 text-white rounded-lg font-bold text-lg hover:bg-gray-800 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              :disabled="currentDay >= maxDay"
              @click="tearOffSheet('left')"
            >
              {{ currentDay === 1 ? '🎉 Kalender starten' : `${getStampDate(currentDay)}` }}
            </button>
            
            <!-- Message when tearing not allowed -->
            <Transition name="fade">
              <div v-if="showTearMessage" class="mt-4 text-center text-red-500 font-medium">
                Abreißen noch nicht möglich
              </div>
            </Transition>

            <!-- Navigation Row -->
            <div class="mt-4 flex items-center" :class="currentDay > 1 ? 'justify-between' : 'justify-end'">
              <!-- Back Button (left) -->
              <button 
                v-if="currentDay > 1"
                class="text-gray-500 hover:text-gray-900 transition-colors text-sm"
                @click="prevDay"
              >
                ← Zurück
              </button>

              <!-- Jump to Today (right) -->
              <button 
                v-if="showJumpButton"
                class="text-gray-500 hover:text-gray-900 transition-colors text-sm"
                @click="jumpToToday"
              >
                {{ isPastYear ? 'Zum letzten Tag →' : 'Zum aktuellen Tag →' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Info Text -->
      <div class="text-center text-gray-400 text-sm mt-8">
        <p>365 Tage · 365 Häuser · Eine Reise durch das Jahr</p>
        <button 
          class="mt-2 text-gray-500 hover:text-gray-700 underline transition-colors"
          @click="showAbout = true"
        >
          Über den Kalender
        </button>
        <!-- Year switch on small screens -->
        <div v-if="otherYear" class="mt-4 lg:hidden">
          <button
            class="text-gray-400 hover:text-gray-200 underline transition-colors"
            @click="switchYear(otherYear.year)"
            @keydown.stop
          >
            {{ otherYearLabel }}
          </button>
        </div>
      </div>
    </div>

    <!-- Year switch tile (desktop, bottom left) -->
    <button
      v-if="isHydrated && otherYear"
      class="hidden lg:block fixed bottom-6 left-6 z-20 w-40 bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 text-gray-900 transition-transform hover:scale-105"
      @click="switchYear(otherYear.year)"
      @keydown.stop
    >
      <span class="block py-2 text-xs font-black tracking-tight">ABRISSBIRNE {{ otherYear.year }}</span>
      <span class="block border-t-2 border-dashed border-gray-300"></span>
      <img :src="`${otherYear.imagePath}/index.png`" alt="" class="w-full h-auto">
      <span class="block py-2 text-sm font-bold">{{ otherYearLabel }}</span>
    </button>

    <!-- About Modal -->
    <Transition name="fade">
      <div 
        v-if="showAbout" 
        class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        @click.self="showAbout = false"
      >
        <div class="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
          <button 
            class="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            @click="showAbout = false"
          >
            ✕
          </button>
          <h2 class="text-xl font-bold text-gray-900 mb-4">Über den Kalender</h2>
          <div class="text-gray-600 space-y-4">
            <p>Der Kalender gibt meine persönliche Ansicht von Baumängeln in der näheren und weiteren Umgebung wieder.</p>
            <p><strong>Das Bildmaterial stammt von folgenden Personen:</strong></p>
            <ul>
            <li class="list-disc list-inside">Johann Edenhofer</li>
            <li class="list-disc list-inside">Reinhard Reif</li>
            <li class="list-disc list-inside">Claudia Stadler</li>
            <li class="list-disc list-inside">Viktor Berg</li>
            <li class="list-disc list-inside">Lisa Berg</li>
            <li class="list-disc list-inside">Michael Pledl</li>
            <li class="list-disc list-inside">Karin Reif</li>
            <li class="list-disc list-inside">Diana Gallrapp</li>
            <li class="list-disc list-inside">Helena Edenhofer</li>
            <li class="list-disc list-inside">Lukas Reif</li>
            <li class="list-disc list-inside">Franz Meindl</li>
            <li class="list-disc list-inside">Jonas Reif</li>
            </ul>
            <p>Gerne könnt ihr Fotos kommentieren unter <a href="mailto:reinhard.reif@kabelmail.de" class="text-blue-600 hover:underline">reinhard.reif@kabelmail.de</a> (am besten mit Angabe des Datumblatts).</p>
            <p>Ebenso würde ich mich über betitelte Fotos freuen, die noch Platz im Kalender finden sollen.</p>
            <p>Reinhard Reif</p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { calendarYears, getYearFor } from '~/data/years'

const maxDay = 366 // Deckblatt + 365 Tage: Blatt 366 = 31.12.

// Year being shown. The server guesses by German time, the client corrects it in onMounted.
const calendarYear = useState('calendarYear', () =>
  getYearFor(Number(new Date().toLocaleDateString('en', { timeZone: 'Europe/Berlin', year: 'numeric' }))).year
)
const activeYear = computed(() => getYearFor(calendarYear.value))
const imagePath = computed(() => activeYear.value.imagePath)

useHead({ title: () => `Rein\`s Abriss-Kalender ${calendarYear.value}` })

// Get stamp date in format "DI 19.09.2027"
// Day 1 = cover, Day 2 = January 1st, so we use dayNumber - 1
function getStampDate(dayNumber: number): string {
  const date = new Date(calendarYear.value, 0, dayNumber - 1)
  const weekday = date.toLocaleDateString('de-DE', { weekday: 'short' }).toUpperCase()
  const dateStr = date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).toUpperCase()
  return `${weekday} ${dateStr}`
}

// Format date for display
// Day 1 = cover, Day 2 = January 1st, so we use dayNumber - 1
function formatDate(dayNumber: number): string {
  if (dayNumber === 1) return `Willkommen zum Abriss-Kalender ${calendarYear.value}`
  const date = new Date(calendarYear.value, 0, dayNumber - 1)
  return date.toLocaleDateString('de-DE', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

// Load saved position from localStorage
function loadSavedPosition(): number {
  if (import.meta.client) {
    const saved = parseInt(localStorage.getItem(activeYear.value.storageKey) ?? '', 10)
    return saved >= 1 ? Math.min(saved, maxDay) : 1
  }
  return 1
}

// Save position to localStorage
function savPosition(day: number) {
  // Previewing must not move the visitor's real position
  if (import.meta.client && !isPreview.value) {
    localStorage.setItem(activeYear.value.storageKey, day.toString())
  }
}

// Check if in preview mode
const route = useRoute()
const isPreview = computed(() => 
  route.query.preview === 'true' || import.meta.dev
)


// State - always start at 1 for SSR, restore from localStorage in onMounted
const currentDay = ref(1)
const isHydrated = ref(false)
const dayInputValue = ref(currentDay.value)
const tearAnimation = ref('')
const isDragging = ref(false)
const startY = ref(0)
const currentSheet = ref<HTMLElement | null>(null)

// Computed
const formattedDate = computed(() => formatDate(currentDay.value))
const dayData = computed(() => {
  if (calendarYear.value === 2026) {
    return activeYear.value.days[currentDay.value] ?? { description: '' }
  }
  return currentDay.value === 1 
    ? { description: '' } 
    : (activeYear.value.days[currentDay.value - 1] ?? { description: '' })
})



const showTearMessage = ref(false)
const showAbout = ref(false)

// Check if tearing is allowed (can only tear to reveal the NEXT day if today >= that next day's date)
const canTear = computed(() => {
  // Preview mode bypasses date restrictions
  if (isPreview.value) return true
  
  // Cover page (day 1) can always be torn off to reveal day 2 (Jan 1st)
  if (currentDay.value === 1) return true
  
  // Check if we can reveal the NEXT page (currentDay + 1)
  // Position 2 = Jan 1st, Position 3 = Jan 2nd, etc.
  // So tearing position N reveals position N+1, which is date (N+1) - 1 = N in January
  // e.g., tearing position 3 (Jan 2nd) reveals position 4 (Jan 3rd)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  // The next day's date: position (currentDay + 1) corresponds to date (currentDay + 1 - 1) = currentDay
  const nextDayDate = new Date(calendarYear.value, 0, currentDay.value) // This is the date of the page being revealed
  nextDayDate.setHours(0, 0, 0, 0)
  
  return today >= nextDayDate
})

// Calculate which calendar day corresponds to today
const todayCalendarDay = computed(() => {
  const now = new Date()
  const startOfYear = new Date(calendarYear.value, 0, 1)
  now.setHours(0, 0, 0, 0)
  startOfYear.setHours(0, 0, 0, 0)
  
  // Before the calendar year starts
  if (now < startOfYear) return 1
  
  // round, not floor: in summer time midnight is an hour short of a full day
  const diffDays = Math.round((now.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24))
  // Day 1 = cover, Day 2 = Jan 1st, so today = diffDays + 2
  return Math.min(diffDays + 2, maxDay)
})

// Show the jump button when user is significantly behind the current date
const showJumpButton = computed(() => {
  return todayCalendarDay.value > 2 && currentDay.value < todayCalendarDay.value
})

// Jump to today's calendar day
function jumpToToday() {
  currentDay.value = todayCalendarDay.value
}

// Years that have started (preview shows all of them)
const thisYear = ref(calendarYear.value)
const isPastYear = computed(() => calendarYear.value < thisYear.value)
const availableYears = computed(() => calendarYears.filter(y => isPreview.value || y.year <= thisYear.value))

// The year to jump to: the previous one, or from the oldest one the next
const otherYear = computed(() =>
  availableYears.value.filter(y => y.year < calendarYear.value).at(-1)
  ?? availableYears.value.find(y => y.year > calendarYear.value)
)
const otherYearLabel = computed(() => {
  if (!otherYear.value) return ''
  return otherYear.value.year < calendarYear.value
    ? `← Zurück zu ${otherYear.value.year}`
    : `Weiter zu ${otherYear.value.year} →`
})

function switchYear(year: number) {
  clearTimeout(tearTimer)
  tearAnimation.value = ''
  calendarYear.value = year
  currentDay.value = loadSavedPosition()
  window.scrollTo({ top: 0 })
}

// Watch currentDay to update input and save position
watch(currentDay, (newVal) => {
  dayInputValue.value = newVal
  savPosition(newVal)
})

// Navigation functions
function prevDay() {
  if (currentDay.value > 1) {
    currentDay.value--
  }
}

function nextDay() {
  if (currentDay.value < maxDay && canTear.value) {
    currentDay.value++
  }
}

function goToSavedDay() {
  currentDay.value = loadSavedPosition()
}

function goToDay() {
  if (dayInputValue.value >= 1 && dayInputValue.value <= maxDay) {
    currentDay.value = dayInputValue.value
  } else {
    alert(`Bitte gib eine Zahl zwischen 1 und ${maxDay} ein.`)
    dayInputValue.value = currentDay.value
  }
}

// Tear off animation
let tearTimer: ReturnType<typeof setTimeout> | undefined
function tearOffSheet(direction: 'down' | 'left' | 'right' = 'left') {
  if (currentDay.value >= maxDay || tearAnimation.value) return
  
  // Check if tearing is allowed
  if (!canTear.value) {
    alert('Abreißen noch nicht möglich')
    return
  }
  
  // Play tear sound
  const audio = new Audio('/sound.mp3')
  audio.play().catch(() => {
    // Ignore autoplay errors
  })
  
  // Randomly choose left or right for variety
  const randomDirection = Math.random() > 0.5 ? 'left' : 'right'
  const actualDirection = direction === 'down' ? randomDirection : direction
  
  const animationClass = actualDirection === 'right' ? 'tear-off-right' : 'tear-off-left'
  tearAnimation.value = animationClass
  
  tearTimer = setTimeout(() => {
    currentDay.value++
    tearAnimation.value = ''
  }, 700)
}

// Drag functionality
function startDrag(e: MouseEvent) {
  if (currentDay.value >= maxDay) return
  isDragging.value = true
  startY.value = e.clientY
}

function startDragTouch(e: TouchEvent) {
  if (currentDay.value >= maxDay) return
  isDragging.value = true
  startY.value = e.touches?.[0]?.clientY ?? 0
}

function handleMouseMove(e: MouseEvent) {
  if (!isDragging.value) return
  
  const deltaY = e.clientY - startY.value
  
  if (deltaY > 100) {
    isDragging.value = false
    tearOffSheet('down')
  }
}

function handleTouchMove(e: TouchEvent) {
  if (!isDragging.value) return
  
  const deltaY = (e.touches?.[0]?.clientY ?? 0) - startY.value
  
  if (deltaY > 100) {
    isDragging.value = false
    tearOffSheet('down')
  }
}

function handleDragEnd() {
  isDragging.value = false
}

// Keyboard navigation
function handleKeydown(e: KeyboardEvent) {
  if ((e.target as HTMLElement).tagName === 'INPUT') return
  
  if (e.key === 'ArrowLeft' && currentDay.value > 1) {
    currentDay.value--
  } else if (e.key === 'ArrowRight' && currentDay.value < maxDay && canTear.value) {
    currentDay.value++
  } else if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault()
    tearOffSheet('down')
  }
}

// Image error handling
function handleImageError(e: Event) {
  const img = e.target as HTMLImageElement
  img.src = 'https://dummyimage.com/1280x720/374151/fff&text=Bild+folgt'
}

// Lifecycle
onMounted(() => {
  thisYear.value = new Date().getFullYear()
  const requestedYear = Number(route.query.year)
  calendarYear.value = availableYears.value.some(y => y.year === requestedYear)
    ? requestedYear
    : getYearFor(thisYear.value).year

  // Jump to specific day via ?day= query parameter
  const dayParam = route.query.day
  if (dayParam) {
    const targetDay = parseInt(dayParam as string, 10)
    if (targetDay >= 1 && targetDay <= maxDay) {
      currentDay.value = targetDay
    }
  } else if (!isPreview.value) {
    // Restore saved position from localStorage on client
    currentDay.value = loadSavedPosition()
  }
  isHydrated.value = true
  
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleDragEnd)
  document.addEventListener('touchmove', handleTouchMove)
  document.addEventListener('touchend', handleDragEnd)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleDragEnd)
  document.removeEventListener('touchmove', handleTouchMove)
  document.removeEventListener('touchend', handleDragEnd)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
