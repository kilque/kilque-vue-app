<template>
  <section class="daily-quote-card" @click="refreshQuote">
    <p class="quote-title">每日一言</p>
    <p class="daily-quote-text">「{{ currentQuote }}」</p>
  </section>
</template>

<script>
import { quotes } from '@/data/siteContent';

export default {
  name: 'DailyQuoteCard',
  data() {
    return {
      currentQuote: '',
      quoteTimer: null
    };
  },
  mounted() {
    this.refreshQuote();
    this.quoteTimer = setInterval(this.refreshQuote, 86400000);
  },
  beforeUnmount() {
    if (this.quoteTimer) {
      clearInterval(this.quoteTimer);
    }
  },
  methods: {
    refreshQuote() {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      this.currentQuote = quotes[randomIndex];
    }
  }
};
</script>

<style scoped>
.daily-quote-card {
  width: calc(100% - 200px);
  margin-top: 1rem;
  padding: 20px;
  border: 2px solid #000;
  border-radius: 10px;
  background-color: #ff69b4;
  box-shadow: 5px 5px #696969;
  text-align: center;
  transition: all 0.5s ease-in-out;
  cursor: pointer;
}

.daily-quote-card:hover {
  background-image: url('@/assets/star.gif');
  background-position: 80% 70%;
  animation: anim-star 0.6s ease-in-out infinite alternate;
}

.quote-title {
  margin: 0 0 0.5rem;
  font-size: 1.3rem;
  text-align: left;
  color: #111827;
}

.daily-quote-text {
  margin-top: 0.5rem;
  margin-bottom: 0;
  color: #111827;
  line-height: 1.8;
  text-align: left;
}

@keyframes anim-star {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-10%);
  }
}

@media (max-width: 960px) {
  .daily-quote-card {
    width: 100%;
  }
}
</style>
