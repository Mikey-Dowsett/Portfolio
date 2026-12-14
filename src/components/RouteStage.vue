<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import MilestoneCard from 'components/MilestoneCard.vue'
import { peakOf } from 'src/utils/mapData'
import { renderTerrain, routePathFor, ROUTE_START_FRACTION } from 'src/utils/mountain'

const props = defineProps({
  label: { type: String, required: true },
  kind: { type: String, required: true },
  records: { type: Array, required: true },
})

const peak = computed(() => peakOf(props.records))
const terrainSvg = computed(() => renderTerrain(props.kind))
const initialPath = computed(() => routePathFor(1000, 1000))

const stageEl = ref(null)
const mapEl = ref(null)
const baseEl = ref(null)
const progressEl = ref(null)
let scrollFrame = null

function scheduleScrollAscent() {
  if (scrollFrame !== null) return
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = null
    updateScrollAscent()
  })
}

function ensureRouteGeometry(stage) {
  const scene = stage.querySelector('.route-scene')
  const base = baseEl.value
  const progress = progressEl.value
  const stops = [...stage.querySelectorAll('.route-stop')]
  if (!scene || !base || !progress || !stops.length) return

  const width = scene.clientWidth
  const height = scene.clientHeight
  const sizeKey = `${width}x${height}`
  if (!width || !height || stage.dataset.routeMeasured === sizeKey) return

  const definition = routePathFor(width, height)
  mapEl.value.setAttribute('viewBox', `0 0 ${width} ${height}`)
  base.setAttribute('d', definition)
  progress.setAttribute('d', definition)
  if (typeof progress.getTotalLength !== 'function') return

  const length = progress.getTotalLength()
  if (!length) return

  stage.dataset.routeLength = String(length)
  stage.style.setProperty('--route-length', length.toFixed(2))
  stops.forEach((stop, index) => {
    const fraction =
      stops.length === 1
        ? 1
        : ROUTE_START_FRACTION +
          ((1 - ROUTE_START_FRACTION) * (stops.length - 1 - index)) / (stops.length - 1)
    const point = progress.getPointAtLength(length * fraction)
    stop.style.left = `${(point.x / width) * 100}%`
    stop.style.top = `${(point.y / height) * 100}%`
  })
  stage.dataset.routeMeasured = sizeKey
}

function updateScrollAscent() {
  const stage = stageEl.value
  if (!stage) return
  ensureRouteGeometry(stage)

  const travel = Math.max(1, stage.offsetHeight - window.innerHeight)
  const progress = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / travel))
  const routeLength = Number(stage.dataset.routeLength) || 0
  if (routeLength) {
    const drawn = 1 - (1 - ROUTE_START_FRACTION) * progress
    stage.style.setProperty('--route-offset', (routeLength * (1 - drawn)).toFixed(2))
  }

  const stops = [...stage.querySelectorAll('.milestone')]
  if (!stops.length) return
  const currentIndex = Math.min(
    stops.length - 1,
    Math.max(0, Math.round(progress * (stops.length - 1))),
  )
  stops.forEach((stop, index) => stop.classList.toggle('is-active', index === currentIndex))
  stage.querySelectorAll('[data-map-dot]').forEach((dot) => {
    const index = Number(dot.dataset.mapDot)
    dot.classList.toggle('is-passed', index <= currentIndex)
    dot.classList.toggle('is-current', index === currentIndex)
  })
}

onMounted(() => {
  window.addEventListener('scroll', scheduleScrollAscent, { passive: true })
  window.addEventListener('resize', scheduleScrollAscent)
  scheduleScrollAscent()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleScrollAscent)
  window.removeEventListener('resize', scheduleScrollAscent)
  if (scrollFrame !== null) {
    window.cancelAnimationFrame(scrollFrame)
    scrollFrame = null
  }
})

defineExpose({ scheduleScrollAscent })
</script>

<template>
  <section ref="stageEl" class="route-stage">
    <h2 class="visually-hidden">{{ label }} route timeline from newest to oldest</h2>
    <div class="route-scene" aria-hidden="true">
      <div v-html="terrainSvg"></div>
      <svg
        ref="mapEl"
        class="route-map"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        focusable="false"
      >
        <path ref="baseEl" class="route-base" :d="initialPath" />
        <path ref="progressEl" class="route-progress" :d="initialPath" />
      </svg>
      <div class="route-stops">
        <span
          v-for="(record, index) in records"
          :key="record.id"
          class="route-stop"
          :class="{ 'is-peak': record.id === peak?.id }"
          :data-map-dot="index"
        ></span>
      </div>
    </div>
    <ol class="timeline" :aria-label="`${label} records from newest to oldest`">
      <MilestoneCard
        v-for="record in records"
        :key="record.id"
        :record="record"
        :is-peak="record.id === peak?.id"
      />
    </ol>
  </section>
</template>
