<template>
  <button
    type="button"
    class="music-player-btn"
    :class="{ playing: isPlaying }"
    @click="togglePlay"
  >
    <span class="music-player-copy">
      <span class="music-player-label">Music</span>
      <span class="music-player-state">{{ isPlaying ? 'Playing' : 'Paused' }}</span>
    </span>
    <span class="music-player-icon" aria-hidden="true">
      <svg v-if="!isPlaying" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7Z" fill="currentColor" />
      </svg>
      <svg v-else viewBox="0 0 24 24">
        <path d="M7 5h3v14H7zm7 0h3v14h-3z" fill="currentColor" />
      </svg>
    </span>
  </button>
</template>

<script>
export default {
  name: 'MusicPlayer',
  data() {
    return {
      isPlaying: false,
      audio: null
    };
  },
  mounted() {
    this.audio = new Audio('/2676283516.mp3');
    this.audio.loop = true;
    this.audio.volume = 0.1;
  },
  methods: {
    togglePlay() {
      if (!this.audio) {
        return;
      }

      if (this.isPlaying) {
        this.audio.pause();
        this.isPlaying = false;
        return;
      }

      this.audio.play()
        .then(() => {
          this.isPlaying = true;
        })
        .catch((error) => {
          console.log('audio playback blocked', error);
        });
    }
  },
  beforeUnmount() {
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
  }
};
</script>

<style scoped>
.music-player-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  min-width: 10rem;
  padding: 0.9rem 1rem;
  border: 1px solid rgba(15, 23, 42, 0.1);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.music-player-btn:hover {
  transform: translateY(-1px);
  border-color: rgba(244, 114, 182, 0.3);
  box-shadow: 0 18px 38px rgba(15, 23, 42, 0.12);
}

.music-player-btn.playing {
  border-color: rgba(244, 114, 182, 0.5);
}

.music-player-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.music-player-label {
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #94a3b8;
}

.music-player-state {
  font-size: 0.98rem;
  color: #0f172a;
}

.music-player-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 999px;
  background: #0f172a;
  color: #fff;
}

.music-player-icon svg {
  width: 1rem;
  height: 1rem;
}
</style>
