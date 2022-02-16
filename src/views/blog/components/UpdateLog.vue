<template>
  <div :class="isLargeDisplay ? 'container-pc' : 'container-mobile'">
    <h3 class="title">更新日志</h3>
    <n-timeline>
      <n-timeline-item type="success" title="创建服务现场" time="2018-04-03 20:46" />
      <n-timeline-item type="success" content="创建服务现场" time="2018-04-03 20:46" />
      <n-timeline-item type="error" title="初步排除网络异常1" content="初步排除网络异常2" time="2018-04-03 20:46" />
      <n-timeline-item type="info" title="技术测试异常1" content="技术测试异常2" time="2018-04-03 20:46" />
    </n-timeline>
  </div>
</template>

<script setup lang="ts">
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import { NTimeline, NTimelineItem } from "naive-ui";

const { isLargeDisplay } = useIsLargeDisplay();
</script>

<style scoped lang="scss">
.container-pc {
  .title {
    font-size: 18px;
    line-height: 64px;
  }
}
.container-mobile {
  .title {
    font-size: 16px;
    line-height: 34px;
    margin-bottom: 10px;
  }
}
</style>
