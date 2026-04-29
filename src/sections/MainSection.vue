<template>
  <section id="top" class="hero-section section-shell">
    <div class="hero-copy">
      <p class="eyebrow">Hello, this is my space</p>
      <h1>kilque</h1>
      <p class="hero-text">
        留一点介绍，留一点分享，也留一点自己喜欢的东西。
      </p>

      <daily-quote-card />
      <music-player />
    </div>

    <div class="hero-visual">
      <div class="hero-image-frame">
        <img src="@/assets/image.jpg" alt="kilque visual">
      </div>
    </div>
  </section>

  <section class="game-section section-shell">
    <div class="game-section-header">
      <h2>试试运气？</h2>
      <p>躲避迎面而来的石头，看你能得多少分</p>
    </div>
    <runner-game />
  </section>
</template>

<script>
import DailyQuoteCard from '@/components/DailyQuoteCard.vue';
import MusicPlayer from '@/components/MusicPlayer.vue';
import RunnerGame from '@/components/RunnerGame.vue';

export default {
  components: {
    DailyQuoteCard,
    MusicPlayer,
    RunnerGame
  }
};
</script>

<style scoped>
.game-section {
  padding: 3rem 0;
}

.game-section-header {
  text-align: center;
  margin-bottom: 2rem;
}

.game-section-header h2 {
  font-size: 2rem;
  margin: 0 0 0.5rem;
  color: #111827;
}

.game-section-header p {
  margin: 0;
  color: #6b7280;
}
</style>
