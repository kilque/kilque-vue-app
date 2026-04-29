<template>
  <div class="app-shell">
    <navbar-element
      :search-query="searchQuery"
      @update-search="searchQuery = $event"
    />
    <router-view v-slot="{ Component }">
      <component :is="Component" :search-query="searchQuery" />
    </router-view>
    <footer-element />
  </div>
</template>

<script>
import NavbarElement from '@/components/NavbarElement.vue';
import FooterElement from '@/components/FooterElement.vue';

export default {
  components: {
    FooterElement,
    NavbarElement
  },
  data() {
    return {
      searchQuery: ''
    };
  }
};
</script>
