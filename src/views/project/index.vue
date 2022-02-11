<script setup lang="ts">
import ProjectHeader from "./components/ProjectHeader.vue";
import ProjectList from "./components/ProjectList.vue";
import PersonList from "./components/PersonList.vue";

</script>
<template>
  <div class="project-container">
    <!-- 头部 -->
    <project-header />
    <!-- 需求项目列表 -->
    <project-list />
    <!-- 专业开发人员 -->
    <person-list />
  </div>
</template>

<style scoped lang="scss">
</style>
