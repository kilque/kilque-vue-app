<template>
  <main class="page-shell">
    <service-section :search-query="searchQuery" />
  </main>
</template>

<script>
import ServiceSection from '@/sections/ServiceSection.vue';

export default {
  components: {
    ServiceSection
  },
  props: {
    searchQuery: {
      type: String,
      default: ''
    }
  }
};
</script>
