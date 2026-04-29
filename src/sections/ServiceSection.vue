<template>
  <section id="tools-section" class="content-section section-shell">
    <div class="section-heading">
      <p class="eyebrow">Tools</p>
      <h2>文档教学和工具分开整理</h2>
      <p class="section-description">
        这里会继续放我想分享的内容。现在先把文档教学类和工具类分开管理，后续扩展会更方便。
      </p>
    </div>

    <div class="share-toolbar surface-card">
      <div>
        <p class="share-toolbar-label">快速查找</p>
        <p class="share-toolbar-copy">
          顶部搜索会同时筛选文档教学和工具内容，方便后面继续增加条目。
        </p>
      </div>
      <p class="share-count">{{ filteredResources.length }} items</p>
    </div>

    <div v-if="!filteredResources.length" class="surface-card empty-state">
      <p>没有找到匹配项，试试换一个关键词。</p>
    </div>

    <template v-else>
      <div class="tool-section-block">
        <div class="tool-section-head">
          <h3>文档教学</h3>
          <p>放教学文档、资料整理和可下载内容。</p>
        </div>

        <div class="resource-grid">
          <article
            v-for="resource in documentResources"
            :key="resource.title"
            class="surface-card resource-card"
          >
            <div class="resource-card-top">
              <span class="resource-badge">{{ resource.category }}</span>
              <p class="resource-type">{{ resource.type === 'download' ? 'Download' : 'Open' }}</p>
            </div>

            <h3>{{ resource.title }}</h3>
            <p class="resource-description">{{ resource.description }}</p>

            <div class="resource-tags">
              <span v-for="tag in resource.tags" :key="tag">{{ tag }}</span>
            </div>

            <a
              class="resource-link"
              :href="resource.href"
              :download="resource.type === 'download'"
              :target="resource.type === 'link' ? '_blank' : null"
              :rel="resource.type === 'link' ? 'noopener noreferrer' : null"
            >
              {{ resource.actionLabel }}
            </a>
          </article>
        </div>
      </div>

      <div class="tool-section-block">
        <div class="tool-section-head">
          <h3>工具</h3>
          <p>放自己做的小工具、练习作品和可打开的页面入口。</p>
        </div>

        <div class="resource-grid">
          <article
            v-for="resource in toolResources"
            :key="resource.title"
            class="surface-card resource-card"
          >
            <div class="resource-card-top">
              <span class="resource-badge">{{ resource.category }}</span>
              <p class="resource-type">{{ resource.type === 'download' ? 'Download' : 'Open' }}</p>
            </div>

            <h3>{{ resource.title }}</h3>
            <p class="resource-description">{{ resource.description }}</p>

            <div class="resource-tags">
              <span v-for="tag in resource.tags" :key="tag">{{ tag }}</span>
            </div>

            <a
              class="resource-link"
              :href="resource.href"
              :download="resource.type === 'download'"
              :target="resource.type === 'link' ? '_blank' : null"
              :rel="resource.type === 'link' ? 'noopener noreferrer' : null"
            >
              {{ resource.actionLabel }}
            </a>
          </article>
        </div>
      </div>
    </template>
  </section>
</template>

<script>
import { resources } from '@/data/siteContent';

export default {
  props: {
    searchQuery: {
      type: String,
      default: ''
    }
  },
  computed: {
    filteredResources() {
      const keyword = this.searchQuery.trim().toLowerCase();

      if (!keyword) {
        return resources;
      }

      return resources.filter((resource) => {
        const haystack = [
          resource.title,
          resource.description,
          resource.category,
          ...(resource.tags || [])
        ].join(' ').toLowerCase();

        return haystack.includes(keyword);
      });
    },
    documentResources() {
      return this.filteredResources.filter((resource) => resource.category === '文档教学');
    },
    toolResources() {
      return this.filteredResources.filter((resource) => resource.category === '工具');
    }
  }
};
</script>
