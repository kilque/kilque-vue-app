<template>
  <header class="site-header">
    <nav class="nav-shell section-shell" aria-label="Primary">
      <router-link to="/" class="brand-mark">
        <span class="brand-title">kilque</span>
        <span class="brand-subtitle">personal space</span>
      </router-link>

      <button
        class="nav-toggle"
        type="button"
        :aria-expanded="isOpen ? 'true' : 'false'"
        aria-controls="site-menu"
        @click="isOpen = !isOpen"
      >
        <span class="sr-only">Toggle navigation</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="1.8"
          />
        </svg>
      </button>

      <div id="site-menu" class="nav-menu" :class="{ open: isOpen }">
        <div class="nav-links">
          <router-link to="/" @click="closeMenu">Home</router-link>
          <router-link to="/about" @click="closeMenu">About</router-link>
          <router-link to="/tools" @click="closeMenu">Tools</router-link>
          <router-link to="/contact" @click="closeMenu">Contact</router-link>
        </div>

        <label class="nav-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M11 5a6 6 0 1 1 0 12a6 6 0 0 1 0-12Zm8 14l-3.2-3.2"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.8"
            />
          </svg>
          <input
            :value="searchQuery"
            type="search"
            placeholder="搜索"
            @input="$emit('update-search', $event.target.value)"
          >
        </label>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  props: {
    searchQuery: {
      type: String,
      default: ''
    }
  },
  emits: ['update-search'],
  data() {
    return {
      isOpen: false
    };
  },
  methods: {
    closeMenu() {
      this.isOpen = false;
    }
  }
};
</script>
