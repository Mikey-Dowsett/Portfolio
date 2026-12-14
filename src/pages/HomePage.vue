<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import RouteStage from 'components/RouteStage.vue'
import json from 'src/assets/data.json'
import { normalizeCollection, orderedRecords } from 'src/utils/mapData'

const collections = computed(() => ({
  projects: orderedRecords(normalizeCollection(json.projects)),
  games: orderedRecords(normalizeCollection(json.games)),
}))

const tabs = [
  { id: 'projects', label: 'Projects' },
  { id: 'games', label: 'Games' },
]

const activeTab = ref('projects')
const stageEls = ref({})
const statusText = ref('Projects route loaded. Explore the portfolio by following the mountain trail.')
const showBackToTop = ref(false)

const externalLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mikey-dowsett' },
  { label: 'GitHub', href: 'https://github.com/Mikey-Dowsett' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/mikeydowsett.bsky.social' },
  { label: 'itch.io', href: 'https://campfire-games.itch.io/' },
]

function selectTab(tab, moveFocus = false) {
  activeTab.value = tab
  const label = tabs.find((candidate) => candidate.id === tab)?.label ?? tab
  statusText.value = `${label} route loaded. ${collections.value[tab].length} items are available.`
  nextTick(() => stageEls.value[tab]?.scheduleScrollAscent())
  if (moveFocus) document.getElementById(`tab-${tab}`)?.focus()
}

function onTabKeydown(event, index) {
  let nextIndex = null
  if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
  if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length
  if (event.key === 'Home') nextIndex = 0
  if (event.key === 'End') nextIndex = tabs.length - 1
  if (nextIndex !== null) {
    event.preventDefault()
    selectTab(tabs[nextIndex].id, true)
  }
}

function updateBackToTop() {
  showBackToTop.value = window.scrollY > 600
}

function scrollToTop() {
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  window.scrollTo({ top: 0, behavior })
}

onMounted(() => {
  updateBackToTop()
  window.addEventListener('scroll', updateBackToTop, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', updateBackToTop))
</script>

<template>
  <q-page class="portfolio-page">
    <a class="skip-link" href="#portfolio-content">Skip to active portfolio route</a>

    <header class="site-header">
      <div class="header-inner">
        <div class="identity">
          <span class="avatar" role="img" aria-label="Portrait of Mikey Dowsett">
            <img src="/images/other/mainmug.jpg" alt="" />
          </span>
          <h1>Mikey Dowsett</h1>
          <p class="identity-welcome">
            I'm a self-taught game developer and software engineer studying Computer Science, and a
            research assistant focused on AI and machine learning. I enjoy building everything from
            games to practical software tools, and in my free time I like rock climbing, camping, and
            playing video games.
          </p>
          <nav class="external-nav" aria-label="Profile and resume links">
            <a
              v-for="link in externalLinks"
              :key="link.label"
              class="external-link"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ link.label }} <span class="external-mark" aria-hidden="true">&#8599;</span>
              <span class="visually-hidden">(opens in a new tab)</span>
            </a>
            <a class="resume-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume <span aria-hidden="true">&#8599;</span>
              <span class="visually-hidden">(opens in a new tab)</span>
            </a>
          </nav>
        </div>
      </div>

      <div class="tab-wrap">
        <div class="portfolio-tabs" role="tablist" aria-label="Portfolio collections">
          <button
            v-for="(tab, index) in tabs"
            :id="`tab-${tab.id}`"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="String(activeTab === tab.id)"
            :aria-controls="`panel-${tab.id}`"
            :tabindex="activeTab === tab.id ? 0 : -1"
            @click="selectTab(tab.id)"
            @keydown="onTabKeydown($event, index)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </header>

    <main id="portfolio-content" tabindex="-1">
      <p class="visually-hidden" role="status" aria-live="polite">{{ statusText }}</p>
      <section
        v-for="tab in tabs"
        :id="`panel-${tab.id}`"
        :key="tab.id"
        role="tabpanel"
        :aria-labelledby="`tab-${tab.id}`"
        :hidden="activeTab !== tab.id"
        tabindex="0"
      >
        <RouteStage
          :ref="(element) => (stageEls[tab.id] = element)"
          :label="tab.label"
          :kind="tab.id"
          :records="collections[tab.id]"
        />
      </section>
    </main>

    <button
      type="button"
      class="back-to-top"
      :class="{ 'is-visible': showBackToTop }"
      aria-label="Back to top"
      :tabindex="showBackToTop ? 0 : -1"
      @click="scrollToTop"
    >
      <span class="back-to-top-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path d="M12 5 L21 19 H3 Z" fill="currentColor" />
        </svg>
      </span>
    </button>
  </q-page>
</template>
