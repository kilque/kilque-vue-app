<template>
  <div class="runner-game-container">
    <div class="runner-game-wrapper">
      <!-- 游戏头部信息 -->
      <div class="game-header">
        <div class="health">
          <span v-for="h in 3" :key="h" class="health-drop" :class="{ active: h <= health }">❤️</span>
        </div>
        <div class="score">积分: {{ score }}</div>
        <div class="level">等级: {{ level }}/{{ maxLevel }}</div>
      </div>

      <!-- 游戏画面 -->
      <div 
        ref="gameCanvas" 
        class="game-canvas" 
        @mousedown="handleMouseDown"
        @mouseup="handleMouseUp"
        @mouseleave="handleMouseUp"
        @contextmenu.prevent
      >
        <!-- 开始/记录按钮 -->
        <div v-if="!gameStarted && !gameOver" class="game-start-screen">
          <div class="start-actions">
            <button @click="startGame">开始游戏</button>
            <button @click="toggleRecords" class="records-btn">通关记录</button>
          </div>
          <div v-if="showRecords" class="records-panel">
            <div class="records-header">
              <h3>留名信息</h3>
              <button @click="toggleRecords" class="close-btn">×</button>
            </div>
            <div v-if="loading" class="loading">加载中...</div>
            <div v-else-if="error" class="error">{{ error }}</div>
            <div v-else class="records-list">
              <div v-for="record in paginatedRecords" :key="record.id" class="record-item">
                <span class="record-name">{{ record.content }}</span>
                <span class="record-date">{{ formatDate(record.created_at) }}</span>
              </div>
            </div>
            <div v-if="totalPages > 1" class="pagination">
              <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1" class="page-btn">上一页</button>
              <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
              <button @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages" class="page-btn">下一页</button>
            </div>
          </div>
        </div>

        <!-- 游戏结束屏幕 -->
        <div v-if="gameOver" class="game-over-screen">
          <div class="game-over-text">{{ gameWon ? 'Congratulations!' : '游戏结束' }}</div>
          <div class="final-score">{{ gameWon ? '通关成功！积分: ' + score : '最终积分: ' + score }}</div>
          <!-- 通关留名 -->
          <div v-if="gameWon" class="name-input-section">
            <input v-model="playerName" type="text" placeholder="请输入您的名字" class="name-input" maxlength="20">
            <button @click="submitName" :disabled="!playerName.trim()" class="submit-btn">确认留名</button>
          </div>
          <button @click="restartGame">重新开始</button>
        </div>

        <!-- 人物 -->
        <div class="player" :class="{ jumping: isJumping }" :style="{ bottom: (80 + playerY) + 'px' }">
          <div class="player-body">
            <div class="player-head"></div>
            <div class="player-body-main"></div>
            <div class="player-legs">
              <div class="leg" :class="{ run: gameStarted && !isJumping }"></div>
              <div class="leg" :class="{ run: gameStarted && !isJumping }"></div>
            </div>
          </div>
        </div>

        <!-- 石头 -->
        <div v-for="stone in stones" :key="stone.id" class="stone" :style="{ left: stone.x + 'px' }">
          ▲
        </div>

        <!-- 地面 -->
        <div class="ground"></div>
      </div>
    </div>
  </div>
</template>

<script>
const API_BASE_URL = 'http://43.138.18.35';

export default {
  name: 'RunnerGame',
  data() {
    return {
      gameStarted: false,
      gameOver: false,
      gameWon: false,
      health: 3,
      score: 0,
      level: 1,
      playerY: 0,
      isJumping: false,
      jumpVelocity: 0,
      gravity: 0.6,
      stones: [],
      gameLoopInterval: null,
      stoneSpawnRate: 100,
      baseSpeed: 8,
      currentSpeed: 8,
      jumpPower: 12,
      gameCanvasWidth: 800,
      maxStonesOnScreen: 4,
      maxLevel: 7,
      mouseDownTime: null,
      minJumpPower: 8,
      maxJumpPower: 16,
      holdTimeForMaxJump: 500,
      playerName: '',
      records: [],
      currentPage: 1,
      pageSize: 5,
      totalRecords: 0,
      showRecords: false,
      loading: false,
      error: ''
    };
  },
  mounted() {
    if (this.$refs.gameCanvas) {
      this.gameCanvasWidth = this.$refs.gameCanvas.offsetWidth;
    }
    this.fetchRecords();
  },
  methods: {
    startGame() {
      if (this.$refs.gameCanvas) {
        this.gameCanvasWidth = this.$refs.gameCanvas.offsetWidth;
      }
      this.gameStarted = true;
      this.gameOver = false;
      this.gameWon = false;
      this.health = 3;
      this.score = 0;
      this.level = 1;
      this.playerY = 0;
      this.isJumping = false;
      this.jumpVelocity = 0;
      this.stones = [];
      this.currentSpeed = this.baseSpeed;
      this.mouseDownTime = null;

      if (this.gameLoopInterval) clearInterval(this.gameLoopInterval);
      this.gameLoopInterval = setInterval(this.gameLoop, 30);
    },
    restartGame() {
      if (this.gameLoopInterval) clearInterval(this.gameLoopInterval);
      this.gameStarted = false;
      this.gameOver = false;
      this.gameWon = false;
      this.health = 3;
      this.score = 0;
      this.level = 1;
      this.playerY = 0;
      this.isJumping = false;
      this.mouseDownTime = null;
      this.stones = [];
    },
    handleMouseDown() {
      if (!this.gameStarted || this.gameOver || this.isJumping) return;
      this.mouseDownTime = Date.now();
    },
    handleMouseUp() {
      if (!this.gameStarted || this.gameOver || this.isJumping || !this.mouseDownTime) return;
      
      const holdTime = Date.now() - this.mouseDownTime;
      const jumpPowerRatio = Math.min(holdTime / this.holdTimeForMaxJump, 1);
      this.jumpVelocity = this.minJumpPower + (this.maxJumpPower - this.minJumpPower) * jumpPowerRatio;
      
      this.isJumping = true;
      this.mouseDownTime = null;
    },
    gameLoop() {
      if (!this.gameStarted || this.gameOver) return;

      // 确保 gameCanvasWidth 被正确设置
      if (!this.gameCanvasWidth || this.gameCanvasWidth === 800) {
        if (this.$refs.gameCanvas) {
          this.gameCanvasWidth = this.$refs.gameCanvas.offsetWidth;
        }
      }

      // 更新跳跃
      if (this.isJumping) {
        this.jumpVelocity -= this.gravity;
        this.playerY += this.jumpVelocity;

        if (this.playerY <= 0) {
          this.playerY = 0;
          this.isJumping = false;
          this.jumpVelocity = 0;
        }
      }

      // 生成石头 - 随机出现，限制最大数量（根据等级调整）
      const maxStones = this.level === 1 ? 4 : this.level === 2 ? 3 : 2;
      if (this.stones.length < maxStones) {
        const spawnChance = Math.max(0.02, 0.08 - this.level * 0.01);
        if (Math.random() < spawnChance) {
          this.stones.push({
            id: Date.now() + Math.random(),
            x: this.gameCanvasWidth
          });
        }
      }

      // 移动石头
      for (let i = this.stones.length - 1; i >= 0; i--) {
        this.stones[i].x -= this.currentSpeed;

        // 碰撞检测
        if (this.checkCollision(this.stones[i])) {
          this.health--;
          this.stones.splice(i, 1);
          if (this.health <= 0) {
            this.endGame();
          }
        } else if (this.stones[i].x < -50) {
          // 石头离开屏幕，加分
          this.score++;
          this.updateLevel();
          this.stones.splice(i, 1);
        }
      }
    },
    checkCollision(stone) {
      const playerLeft = this.gameCanvasWidth / 2 - 25;
      const playerRight = playerLeft + 50;
      const playerBottom = 80 + this.playerY;
      const playerTop = playerBottom + 60;

      const stoneLeft = stone.x + 6;
      const stoneRight = stone.x + 24;
      const stoneBottom = 80;
      const stoneTop = stoneBottom + 24;

      return (
        playerRight > stoneLeft &&
        playerLeft < stoneRight &&
        playerTop > stoneBottom &&
        playerBottom < stoneTop
      );
    },
    updateLevel() {
      this.level = Math.floor(this.score / 5) + 1;
      if (this.level >= this.maxLevel) {
        this.level = this.maxLevel;
        this.winGame();
        return;
      }
      this.currentSpeed = this.baseSpeed + this.level * 1.5;
      this.maxJumpPower = 16 + this.level * 0.4;
    },
    winGame() {
      this.gameWon = true;
      this.endGame();
    },
    endGame() {
      this.gameOver = true;
      this.gameStarted = false;
      if (this.gameLoopInterval) clearInterval(this.gameLoopInterval);
    },
    submitName() {
      if (!this.playerName.trim()) return;
      
      fetch(`${API_BASE_URL}/kilqueblog/gamestone/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          content: this.playerName.trim()
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.code === 0) {
          alert('留名成功！');
          this.playerName = '';
          this.showRecords = true;
          this.fetchRecords();
        } else {
          alert('留名失败，请重试');
        }
      })
      .catch(error => {
        console.error('Error:', error);
        alert('网络错误，请重试');
      });
    },
    toggleRecords() {
      this.showRecords = !this.showRecords;
      if (this.showRecords) {
        this.fetchRecords();
      }
    },
    closeRecords() {
      this.showRecords = false;
    },
    fetchRecords() {
      this.loading = true;
      this.error = '';
      
      fetch(`${API_BASE_URL}/kilqueblog/gamestone/query`)
      .then(response => response.json())
      .then(data => {
        this.records = Array.isArray(data) ? data : (data.data || []);
        this.totalRecords = this.records.length;
        this.currentPage = 1;
      })
      .catch(error => {
        console.error('Error:', error);
        this.error = '网络错误';
      })
      .finally(() => {
        this.loading = false;
      });
    },
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
      }
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('zh-CN') + ' ' + date.toLocaleTimeString('zh-CN', { hour12: false });
    }
  },
  computed: {
    paginatedRecords() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      return this.records.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.records.length / this.pageSize);
    }
  },
  beforeUnmount() {
    if (this.gameLoopInterval) clearInterval(this.gameLoopInterval);
  }
};

</script>

<style scoped>
.runner-game-container {
  width: 100%;
  padding: 3rem 0;
  background: rgba(244, 114, 182, 0.05);
  border-radius: 24px;
  margin: 2rem 0;
}

.runner-game-wrapper {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.game-header {
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-bottom: 1rem;
  font-weight: 600;
  font-size: 0.95rem;
}

.health {
  display: flex;
  gap: 0.3rem;
}

.health-drop {
  font-size: 1.5rem;
  opacity: 0.3;
  transition: opacity 0.2s ease;
}

.health-drop.active {
  opacity: 1;
}

.score,
.level {
  font-size: 0.9rem;
  color: #ef5da8;
}

.game-canvas {
  position: relative;
  width: 100%;
  height: 360px;
  background: linear-gradient(180deg, rgba(248, 248, 246, 0.5) 0%, rgba(244, 183, 211, 0.15) 100%);
  border: 2px solid rgba(244, 114, 182, 0.3);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
}

.game-start-screen,
.game-over-screen {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(248, 248, 246, 0.95);
  z-index: 10;
  gap: 1rem;
}

.start-actions {
  display: flex;
  gap: 0.6rem;
  justify-content: center;
  align-items: center;
}

.start-actions button {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  border: none;
  border-radius: 999px;
  background: #ef5da8;
  color: white;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}

.start-actions button:hover {
  transform: translateY(-1px);
}

.start-actions .records-btn {
  background: #6d28d9;
}

.start-actions .records-btn:hover {
  background: #7c3aed;
}

.game-start-btn button,
.game-over-screen button {
  padding: 0.6rem 1.4rem;
  font-size: 0.95rem;
  font-weight: 600;
  border: none;
  border-radius: 999px;
  background: #ef5da8;
  color: white;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.game-start-btn button:hover,
.game-over-screen button:hover {
  transform: translateY(-2px);
}

.game-over-text {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
}

.final-score {
  font-size: 1.2rem;
  color: #ef5da8;
  font-weight: 600;
}

.player {
  position: absolute;
  left: 50%;
  bottom: 80px;
  transform: translateX(-50%);
  z-index: 5;
  transition: bottom 0.05s linear;
}

.player.jumping {
  animation: none;
}

.player-body {
  position: relative;
  width: 50px;
  height: 60px;
}

.player-head {
  position: absolute;
  width: 16px;
  height: 16px;
  background: #111827;
  border-radius: 50%;
  top: 0;
  left: 17px;
}

.player-body-main {
  position: absolute;
  width: 10px;
  height: 24px;
  background: #ef5da8;
  top: 18px;
  left: 20px;
  border-radius: 4px;
}

.player-legs {
  position: absolute;
  bottom: 0;
  left: 20px;
  display: flex;
  gap: 6px;
}

.leg {
  width: 4px;
  height: 16px;
  background: #111827;
  border-radius: 2px;
  animation: none;
  transform-origin: top center;
}

.leg.run {
  animation: leg-run 0.4s infinite;
}

.leg:last-child {
  animation-delay: 0.2s;
}

@keyframes leg-run {
  0%, 100% {
    transform: rotateZ(0deg);
  }
  50% {
    transform: rotateZ(-30deg);
  }
}

.stone {
  position: absolute;
  bottom: 84px;
  font-size: 1.8rem;
  line-height: 1;
  color: #111827;
  z-index: 4;
  width: 24px;
  text-align: center;
  transform: translateX(-50%);
}

.ground {
  position: absolute;
  bottom: 80px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #111827, transparent);
}

/* 通关留名样式 */
.name-input-section {
  margin: 0.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  align-items: center;
}

.name-input {
  padding: 0.5rem 1rem;
  border: 2px solid #ef5da8;
  border-radius: 8px;
  font-size: 1rem;
  text-align: center;
  width: 200px;
  background: white;
  color: #111827;
}

.name-input:focus {
  outline: none;
  border-color: #d946ef;
}

.submit-btn {
  padding: 0.5rem 1.5rem;
  background: #ef5da8;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.submit-btn:hover:not(:disabled) {
  background: #d946ef;
}

.submit-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.records-btn {
  padding: 0.5rem 1rem;
  background: #ef5da8;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.records-btn:hover {
  background: #d946ef;
}

.records-panel {
  width: min(560px, calc(100% - 3rem));
  max-height: 240px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 0.8rem;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
}

.records-panel .records-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.records-panel .records-header h3 {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 800;
}

.records-panel .close-btn {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 28px;
  height: 28px;
}

.records-panel .records-list {
  max-height: 110px;
  overflow-y: auto;
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.35rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.record-name {
  font-weight: 600;
  color: #111827;
  font-size: 0.85rem;
}

.record-date {
  font-size: 0.75rem;
  color: #6b7280;
}

.records-panel .pagination {
  margin-top: 0.4rem;
}

.records-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.1rem;
}

.records-header h3 {
  margin: 0;
  color: #111827;
  font-size: 1.5rem;
  font-weight: 700;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #111827;
}

.loading,
.error {
  text-align: center;
  padding: 2rem;
  color: #6b7280;
}

.error {
  color: #ef4444;
}

.records-list {
  max-height: 300px;
  overflow-y: auto;
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.record-item:last-child {
  border-bottom: none;
}

.record-name {
  font-weight: 600;
  color: #111827;
}

.record-date {
  font-size: 0.875rem;
  color: #6b7280;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.page-btn {
  padding: 0.25rem 0.6rem;
  background: #ef5da8;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.75rem;
  transition: background 0.2s ease;
}

.page-btn:hover:not(:disabled) {
  background: #d946ef;
}

.page-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.page-info {
  font-size: 0.75rem;
  color: #6b7280;
}
</style>
