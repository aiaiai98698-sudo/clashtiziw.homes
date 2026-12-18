<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{
  items?: Array<{ q: string; a: string }>
  heading?: string
}>()

const { frontmatter } = useData()

const faqs = computed(() => {
  if (props.items && props.items.length > 0) return props.items
  return Array.isArray(frontmatter.value.faqItems) ? frontmatter.value.faqItems : []
})
</script>

<template>
  <section v-if="faqs.length > 0" class="ctw-faq-section" aria-label="常见问题">
    <h2 id="faq">{{ heading || '常见问题与直接解答（FAQ）' }}</h2>
    <div class="ctw-faq-list">
      <article v-for="(item, idx) in faqs" :key="idx" class="ctw-faq-item">
        <h3>{{ item.q }}</h3>
        <p>{{ item.a }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.ctw-faq-section {
  margin-top: 24px;
}
.ctw-faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ctw-faq-item {
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 13px 16px;
}
.ctw-faq-item h3 {
  margin: 0 0 6px;
  font-size: 0.98rem;
  color: var(--ctw-indigo-dark);
}
.ctw-faq-item p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ctw-text-secondary);
  line-height: 1.62;
}
</style>
