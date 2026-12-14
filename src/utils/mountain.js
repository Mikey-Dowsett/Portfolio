export const ROUTE_START_FRACTION = 0.1

const ROUTE_SHAPE = [
  [0.15, 1.04],
  [0.3, 0.96, 0.14, 0.88, 0.31, 0.84],
  [0.49, 0.8, 0.25, 0.7, 0.42, 0.635],
  [0.59, 0.575, 0.45, 0.475, 0.62, 0.425],
  [0.72, 0.395, 0.71, 0.365, 0.755, 0.305],
]

export function routePathFor(width, height) {
  const pair = (x, y) => `${(x * width).toFixed(2)} ${(y * height).toFixed(2)}`
  return ROUTE_SHAPE.map((segment, index) =>
    index === 0
      ? `M${pair(segment[0], segment[1])}`
      : `C${pair(segment[0], segment[1])} ${pair(segment[2], segment[3])} ${pair(segment[4], segment[5])}`,
  ).join('')
}

const RIDGE_MID = 'M0 440L147 605L246 440L426 770L564 647L660 815L826 701L1000 833V1000H0z'

function coniferBand() {
  const trees = [
    [942, 892], [896, 866], [852, 906], [804, 838], [760, 874],
    [714, 910], [670, 886], [624, 850], [582, 900], [538, 828],
    [494, 872], [452, 912], [398, 884], [346, 920], [294, 892],
    [242, 928], [184, 906], [122, 936], [66, 902],
  ]
  return trees
    .map(
      ([x, y], index) =>
        `<path d="M${x} ${y - 36}l-8 20h16zM${x} ${y - 24}l-11 24h22z" fill="#0c2f3b" opacity="${index % 3 === 0 ? 0.62 : 0.48}"/>`,
    )
    .join('')
}

function ridgeFacets(key) {
  const facets = [
    { x1: 0, y1: 440, x2: 147, y2: 605, lit: true },
    { x1: 147, y1: 605, x2: 246, y2: 440, lit: false },
    { x1: 246, y1: 440, x2: 426, y2: 770, lit: true },
    { x1: 426, y1: 770, x2: 564, y2: 647, lit: false },
    { x1: 564, y1: 647, x2: 660, y2: 815, lit: true },
    { x1: 660, y1: 815, x2: 826, y2: 701, lit: false },
    { x1: 826, y1: 701, x2: 1000, y2: 833, lit: true },
  ]

  return facets
    .map((facet, index) => {
      const color = facet.lit ? '#2f6c79' : '#071d28'
      const opacity = facet.lit ? 0.4 : 0.5
      const dx = facet.x2 - facet.x1
      const dy = facet.y2 - facet.y1
      const len = Math.sqrt(dx * dx + dy * dy)
      const nx = dx / len
      const ny = dy / len

      return `<linearGradient id="facet-${key}-${index}" x1="${0.5 - nx * 0.5}" y1="${0.5 - ny * 0.5}" x2="${0.5 + nx * 0.5}" y2="${0.5 + ny * 0.5}">
        <stop offset="0" stop-color="${color}" stop-opacity="${opacity}"/>
        <stop offset="1" stop-color="${color}" stop-opacity="0"/>
      </linearGradient>
      <path d="M${facet.x1} ${facet.y1}L${facet.x2} ${facet.y2}V1000H${facet.x1}z" fill="url(#facet-${key}-${index})"/>`
    })
    .join('')
}

function snowDepth(minY) {
  if (minY <= 480) return 95
  if (minY <= 660) return 70
  return 50
}

const NEAR_RIDGE = [
  { x1: 0, y1: 440, x2: 147, y2: 605, lit: true },
  { x1: 147, y1: 605, x2: 246, y2: 440, lit: false },
  { x1: 246, y1: 440, x2: 426, y2: 770, lit: true },
  { x1: 426, y1: 770, x2: 564, y2: 647, lit: false },
  { x1: 564, y1: 647, x2: 660, y2: 815, lit: true },
  { x1: 660, y1: 815, x2: 826, y2: 701, lit: false },
  { x1: 826, y1: 701, x2: 1000, y2: 833, lit: true },
]

const MID_RIDGE = [
  { x1: 0, y1: 690, x2: 128, y2: 588, lit: true },
  { x1: 128, y1: 588, x2: 261, y2: 712, lit: false },
  { x1: 261, y1: 712, x2: 387, y2: 468, lit: true },
  { x1: 387, y1: 468, x2: 485, y2: 625, lit: false },
  { x1: 485, y1: 625, x2: 666, y2: 271, lit: true },
  { x1: 666, y1: 271, x2: 792, y2: 480, lit: false },
  { x1: 792, y1: 480, x2: 901, y2: 393, lit: true },
  { x1: 901, y1: 393, x2: 1000, y2: 500, lit: false },
]

const TERMINAL_RIDGE = [
  { x1: 420, y1: 1000, x2: 610, y2: 520, lit: true },
  { x1: 610, y1: 520, x2: 754, y2: 300, lit: true },
  { x1: 754, y1: 300, x2: 890, y2: 470, lit: false },
  { x1: 890, y1: 470, x2: 1000, y2: 640, lit: false },
]

function snowBand(segments, palette, tone) {
  const droop = 14
  const color = tone === 'lit' ? palette.lit : palette.shadow
  const opacity = tone === 'lit' ? palette.litOpacity : palette.shadowOpacity
  const points = []

  segments.forEach((segment, index) => {
    if (index === 0) points.push([segment.x1, segment.y1])
    points.push([segment.x2, segment.y2])
  })
  if (!points.length) return ''

  const depthAt = (y) => snowDepth(y) * palette.scale
  let top = ''
  points.forEach(([x, y], index) => {
    top += `${index === 0 ? 'M' : 'L'}${x} ${y}`
  })

  const last = points.length - 1
  let bottom = `L${points[last][0]} ${points[last][1] + depthAt(points[last][1])}`
  for (let index = last - 1; index >= 0; index -= 1) {
    const midX = (points[index][0] + points[index + 1][0]) / 2
    const midY = (points[index][1] + points[index + 1][1]) / 2
    const depth = depthAt(Math.min(points[index][1], points[index + 1][1]))
    bottom += `Q${midX} ${midY + depth + droop} ${points[index][0]} ${points[index][1] + depthAt(points[index][1])}`
  }
  bottom += 'z'

  return `<path d="${top} ${bottom}" fill="${color}" opacity="${opacity}"/>`
}

function litRuns(segments) {
  const runs = []
  let current = null
  segments.forEach((segment) => {
    if (segment.lit) {
      if (!current) current = []
      current.push(segment)
    } else if (current) {
      runs.push(current)
      current = null
    }
  })
  if (current) runs.push(current)
  return runs
}

function snowCaps(segments, palette) {
  if (!segments.length) return ''
  const base = snowBand(segments, palette, 'shadow')
  const highlights = litRuns(segments).map((run) => snowBand(run, palette, 'lit')).join('')
  return base + highlights
}

const FOREGROUND_SNOW = {
  lit: '#f5faf8',
  shadow: '#9db5af',
  litOpacity: 0.92,
  shadowOpacity: 0.8,
  scale: 1,
}
const MID_SNOW = {
  lit: '#e8f3f0',
  shadow: '#9db6b0',
  litOpacity: 0.6,
  shadowOpacity: 0.5,
  scale: 0.65,
}

function screeField() {
  const marks = []
  for (let index = 0; index < 48; index += 1) {
    const x = 1000 - ((index * 137) % 1000) - (index % 3) * 6
    const y = 872 + ((index * 53) % 118)
    const light = index % 2 === 0
    marks.push(
      `<circle cx="${x}" cy="${y}" r="${3 + (index % 4)}" fill="${light ? '#dff0ea' : '#07222e'}" opacity="${light ? 0.09 : 0.2}"/>`,
    )
  }
  return marks.join('')
}

export function renderTerrain(key) {
  return `<svg class="route-terrain" viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
    <defs>
      <linearGradient id="haze-far-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dff0f0" stop-opacity="0"/>
        <stop offset="1" stop-color="#dff0f0" stop-opacity=".55"/>
      </linearGradient>
      <linearGradient id="haze-mid-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e7f2ea" stop-opacity="0"/>
        <stop offset="1" stop-color="#e7f2ea" stop-opacity=".28"/>
      </linearGradient>
      <linearGradient id="mist-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".6" stop-color="#ffffff" stop-opacity=".32"/>
        <stop offset=".85" stop-color="#ffffff" stop-opacity=".48"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity=".48"/>
      </linearGradient>
      <radialGradient id="fog-${key}">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".45"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cloud-grad-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".7" stop-color="#f6faf9"/>
        <stop offset="1" stop-color="#d7e6e8"/>
      </linearGradient>
      <filter id="cloud-soft-${key}" x="-15%" y="-20%" width="130%" height="140%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
      <clipPath id="ridge-${key}"><path d="${RIDGE_MID}"/></clipPath>
    </defs>
    <rect x="0" y="470" width="1000" height="370" fill="url(#haze-far-${key})"/>
    <g class="route-cloud route-cloud-a" opacity=".5">
      <path d="M112 190a36 36 0 0 1 8-58a46 46 0 0 1 84-10a40 40 0 0 1 62 22a32 32 0 0 1 4 46H112z" fill="url(#cloud-grad-${key})" filter="url(#cloud-soft-${key})"/>
    </g>
    <g class="route-cloud route-cloud-b" opacity=".4">
      <path d="M650 262a40 40 0 0 1 10-66a52 52 0 0 1 94-12a46 46 0 0 1 70 24a36 36 0 0 1 6 54H650z" fill="url(#cloud-grad-${key})" filter="url(#cloud-soft-${key})"/>
    </g>
    <path d="M0 1000V690l128-102 133 124 126-244 98 157 181-354 126 209 109-87 99 107v500z" fill="#1d4a55" opacity=".55"/>
    ${snowCaps(MID_RIDGE, MID_SNOW)}
    <rect x="0" y="560" width="1000" height="380" fill="url(#haze-mid-${key})"/>
    <path d="M420 1000L610 520L754 300L890 470L1000 640V1000z" fill="#2f6470"/>
    ${snowCaps(TERMINAL_RIDGE, FOREGROUND_SNOW)}
    <path d="${RIDGE_MID}" fill="#143846"/>
    <g clip-path="url(#ridge-${key})">
      ${ridgeFacets(key)}
      ${snowCaps(NEAR_RIDGE, FOREGROUND_SNOW)}
      ${coniferBand()}
      ${screeField()}
    </g>
    <rect class="route-mist" x="0" y="720" width="1000" height="280" fill="url(#mist-${key})"/>
    <ellipse class="route-fog" cx="230" cy="872" rx="330" ry="72" fill="url(#fog-${key})"/>
    <ellipse class="route-fog" cx="700" cy="918" rx="380" ry="84" fill="url(#fog-${key})"/>
    <ellipse class="route-fog" cx="520" cy="838" rx="250" ry="48" fill="url(#fog-${key})"/>
    <path d="M0 176h1000M0 284h1000M0 392h1000M0 500h1000" stroke="#ffffff" stroke-opacity=".12" stroke-width="2" vector-effect="non-scaling-stroke"/>
  </svg>`
}
