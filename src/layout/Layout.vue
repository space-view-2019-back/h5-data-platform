<script setup lang="ts">
import {
  NSpace,
  NLayout,
  NLayoutHeader,
  NLayoutContent,
  NLayoutFooter,
} from "naive-ui";
import Header from "./Header.vue";
</script>
<template>
  <n-space vertical size="large">
    <n-layout>
      <n-layout-header>
        <Header></Header>
      </n-layout-header>
      <n-layout-content>
        <router-view></router-view>
      </n-layout-content>
    </n-layout>
  </n-space>
</template>

<style lang="scss" scoped>
:deep(.n-space) {
  overflow-x: hidden;
  height: 100vh;
}
</style>
