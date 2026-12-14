const LINK_FIELDS = [
  { field: 'github', label: 'GitHub' },
  { field: 'demo', label: 'Demo' },
  { field: 'itch', label: 'itch.io' },
  { field: 'armor', label: 'ArmorGames' },
]

export function splitTags(tags) {
  return String(tags || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

function buildLinks(record) {
  return LINK_FIELDS.filter(({ field }) => record[field]).map(({ field, label }) => ({
    label,
    url: record[field],
  }))
}

export function normalizeRecord(record) {
  return {
    id: record.id,
    title: record.title,
    description: record.desc,
    tags: splitTags(record.tags),
    archived: Boolean(record.archive),
    featured: Boolean(record.highlight),
    imageSrc: record.src,
    imageAlt: `${record.title} project artwork`,
    companyName: record.company || '',
    links: buildLinks(record),
  }
}

export function normalizeCollection(records) {
  return records.map(normalizeRecord)
}

export function orderedRecords(records) {
  return [...records].sort(
    (first, second) => Number(second.featured) - Number(first.featured) || second.id - first.id,
  )
}

export function peakOf(records) {
  return records[0] ?? null
}
