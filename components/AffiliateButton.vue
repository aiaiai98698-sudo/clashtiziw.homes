<script setup lang="ts">
import { computed } from 'vue'
import affiliates from '../data/affiliates.json'

const props = withDefaults(defineProps<{
  brandId: string
  label?: string
  variant?: 'gold' | 'primary' | 'outline'
  showDisclosure?: boolean
  showPromo?: boolean
  compact?: boolean
}>(), {
  variant: 'primary',
  showDisclosure: true,
  showPromo: false,
  compact: false
})

const entry = computed(() => affiliates.find((a) => a.brandId === props.brandId))

function trackClick() {
  if (typeof window !== 'undefined' && entry.value) {
    window.dispatchEvent(new CustomEvent('ctw:cta-click', {
      detail: {
        brandId: entry.value.brandId,
        brandName: entry.value.brandName,
        timestamp: new Date().toISOString().slice(0, 10)
      }
    }))
  }
}
</script>

<template>
  <div v-if="entry" class="ctw-aff-wrap" :class="{ 'is-compact': compact }">
    <div class="ctw-aff-row">
      <a
        :href="entry.url"
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        class="ctw-btn"
        :class="`ctw-btn-${variant}`"
        @click="trackClick"
      >
        {{ label || `前往 ${entry.brandName} 注册入口` }} ↗
      </a>
      <span v-if="showPromo && entry.promoCode" class="ctw-promo-pill">
        优惠码：<code>{{ entry.promoCode }}</code>
      </span>
    </div>
    <p v-if="showDisclosure" class="ctw-disclosure-note">
      {{ entry.disclosure }}
    </p>
  </div>
</template>

<style scoped>
.ctw-aff-wrap {
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
}
.ctw-aff-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.ctw-promo-pill {
  font-size: 0.78rem;
  color: var(--ctw-gold-dark);
  background: var(--ctw-gold-soft);
  border: 1px solid var(--ctw-gold-border);
  padding: 4px 9px;
  border-radius: var(--ctw-radius-sm);
  font-weight: 600;
}
.ctw-promo-pill code {
  background: #FFFFFF;
  padding: 1px 5px;
  border-radius: 3px;
  color: var(--ctw-indigo-dark);
  font-weight: 700;
}
.is-compact .ctw-btn {
  padding: 6px 11px;
  font-size: 0.8rem;
}
</style>
