<template>
  <!-- 播放按钮 - 可调整class适应你的设计 -->
  <button @click="togglePlay" 
          :class="[
            'music-player-btn',
            isPlaying ? 'playing' : '',
            'w-12 h-12 rounded-full flex items-center justify-center',
            'bg-blue-500 text-white shadow-lg hover:bg-blue-600 transition'
          ]">
    <!-- 播放/暂停图标 -->
    <svg v-if="!isPlaying" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z"/>
    </svg>
    <svg v-else class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
    </svg>
  </button>
</template>

<script>
export default {
  name: 'MusicPlayer',
  data() {
    return {
      isPlaying: false,
      audio: null,
      autoPlayAttempted: false
    };
  },
  mounted() {
    // 初始化音频
    this.audio = new Audio('/2676283516.mp3');
    this.audio.loop = true;
    this.audio.volume = 0.1;
    
    // 立即尝试自动播放
    this.attemptAutoPlay();
    
    // 同时监听页面交互作为备选方案
    document.addEventListener('click', this.initAudio, { once: true });
  },
  methods: {
    attemptAutoPlay() {
      if (this.autoPlayAttempted) return;
      
      // 尝试自动播放
      this.audio.play().then(() => {
        this.isPlaying = true;
        this.autoPlayAttempted = true;
        console.log('自动播放成功');
      }).catch(error => {
        console.log('自动播放被阻止:', error.message);
        this.autoPlayAttempted = true;
        // 自动播放失败，等待用户手动点击
      });
    },
    
    initAudio() {
      // 用户首次点击页面时尝试播放
      if (!this.isPlaying && !this.autoPlayAttempted) {
        this.attemptAutoPlay();
      }
    },
    
    togglePlay() {
      if (this.isPlaying) {
        this.audio.pause();
        this.isPlaying = false;
      } else {
        this.audio.play().then(() => {
          this.isPlaying = true;
        }).catch(e => {
          console.log('播放失败:', e);
        });
      }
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
  transition: all 0.3s ease;
}
.music-player-btn.playing {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
  100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
}
</style>