<template>
  <section id="contact-section" class="content-section section-shell">
    <div class="section-heading">
      <p class="eyebrow">Contact</p>
      <h2>留一句话吧</h2>
      <p class="section-description">
        原有留言逻辑继续保留。如果你愿意，可以在这里留下短短一句。
      </p>
    </div>

    <div class="contact-grid">
      <article class="surface-card contact-card">
        <label class="contact-label" for="contact-message">你的留言</label>
        <textarea
          id="contact-message"
          v-model="messageInput"
          class="contact-textarea"
          placeholder="写点什么都可以。"
        />
        <div class="contact-actions">
          <button
            type="button"
            class="button-primary"
            :disabled="isSubmitting"
            @click="submitMessage"
          >
            {{ isSubmitting ? '提交中...' : '提交留言' }}
          </button>
          <p class="contact-status">{{ statusText }}</p>
        </div>
      </article>

      <article class="surface-card contact-feed">
        <div class="contact-feed-head">
          <h3>最新留言</h3>
          <button type="button" class="quote-refresh" @click="loadMessages">刷新</button>
        </div>

        <p v-if="isLoading" class="contact-hint">留言加载中...</p>
        <p v-else-if="!messages.length" class="contact-hint">暂时还没有留言。</p>

        <div v-else class="message-list">
          <div v-for="(message, index) in messages" :key="`${message}-${index}`" class="message-item">
            {{ message }}
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script>
const QUERY_URL = 'http://43.138.18.35/kilqueblog/Index/queryDatabase';
const ADD_URL = 'http://43.138.18.35/kilqueblog/Index/addDatabase';

export default {
  data() {
    return {
      messageInput: '',
      messages: [],
      isLoading: false,
      isSubmitting: false,
      statusText: '欢迎留下你想说的话。'
    };
  },
  mounted() {
    this.loadMessages();
  },
  methods: {
    async requestMessageList(url, payload) {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ data: payload })
      });

      if (!response.ok) {
        throw new Error(`request failed: ${response.status}`);
      }

      return response.json();
    },
    async loadMessages() {
      this.isLoading = true;
      this.statusText = '正在同步留言...';

      try {
        const result = await this.requestMessageList(QUERY_URL, '请求发送成功');
        this.messages = result.map((item) => item.content);
        this.statusText = '留言已更新。';
      } catch (error) {
        console.log(error);
        this.statusText = '留言暂时加载失败。';
      } finally {
        this.isLoading = false;
      }
    },
    async submitMessage() {
      const message = this.messageInput.trim();
      if (!message) {
        this.statusText = '先写一点内容再提交吧。';
        return;
      }

      this.isSubmitting = true;
      this.statusText = '正在提交...';

      try {
        const result = await this.requestMessageList(ADD_URL, message);
        this.messages = result.map((item) => item.content);
        this.messageInput = '';
        this.statusText = '提交成功，已经帮你刷新留言。';
      } catch (error) {
        console.log(error);
        this.statusText = '提交失败，稍后再试试。';
      } finally {
        this.isSubmitting = false;
      }
    }
  }
};
</script>
