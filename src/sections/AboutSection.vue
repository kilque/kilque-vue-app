<template>
  <section id="about-section" class="content-section section-shell">
    <div class="section-heading">
      <p class="eyebrow">About</p>
      <h2>欢迎来到这里</h2>
    </div>

    <div class="about-grid">
      <article class="surface-card about-card">
        <p>
          这里会慢慢放一些我想留住的内容。可能是简短介绍，可能是学习文档，也可能只是做过的小工具。
        </p>
        <p>
          如果你刚好路过，希望你能在这里看到一点轻松，也看到一点认真生活的痕迹。
        </p>
      </article>

      <article class="surface-card about-card">
        <p class="about-label">欢迎语</p>
        <p>
          愿你今天顺利，愿你最近有新的灵感，愿每一次打开这个页面都不会太匆忙。
        </p>
        <a class="inline-link" :href="resumeHref" download>下载我的简历</a>
      </article>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      resumeHref: encodeURI('/软件测试_杨刚简历2026.docx')
    };
  }
};
</script>
