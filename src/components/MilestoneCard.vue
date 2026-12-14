<script setup>
defineProps({
  record: { type: Object, required: true },
  isPeak: { type: Boolean, default: false },
})
</script>

<template>
  <li class="milestone" :class="{ 'is-peak': isPeak }">
    <div class="milestone-card">
      <div class="record-art">
        <img :src="record.imageSrc" :alt="record.imageAlt" loading="lazy" />
      </div>
      <article class="record-copy">
        <h3>
          {{ record.title }}
          <span class="record-index">{{ record.id }}</span>
        </h3>
        <p v-if="record.companyName" class="company-line">{{ record.companyName }}</p>
        <p class="record-description">{{ record.description }}</p>
        <div class="tags" aria-label="Skills and tools">
          <span v-for="tag in record.tags" :key="tag" class="tag">{{ tag }}</span>
          <span
            v-if="record.featured || record.archived"
            class="tag"
            :class="{ 'featured-tag': record.featured, 'archived-tag': record.archived }"
          >
            {{ [record.featured && 'Featured', record.archived && 'Archived'].filter(Boolean).join(' · ') }}
          </span>
        </div>
        <nav v-if="record.links.length" class="record-links" aria-label="Project links">
          <a
            v-for="link in record.links"
            :key="link.url"
            class="item-link"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ link.label }} <span aria-hidden="true">&#8599;</span>
            <span class="visually-hidden">(opens in a new tab)</span>
          </a>
        </nav>
      </article>
    </div>
  </li>
</template>
