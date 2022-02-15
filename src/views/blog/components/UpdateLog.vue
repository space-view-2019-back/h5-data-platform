<template>
  <div :class="isLargeDisplay ? 'container-pc' : 'container-mobile'">
    <h3 class="title">更新日志</h3>
    <NTimeline>
      <NTimelineItem content="啊" />
      <NTimelineItem type="success" title="成功" content="哪里成功" time="2018-04-03 20:46" />
      <NTimelineItem type="error" content="哪里错误" time="2018-04-03 20:46" />
      <NTimelineItem type="warning" title="警告" content="哪里警告" time="2018-04-03 20:46" />
      <NTimelineItem type="info" title="信息" content="是的" time="2018-04-03 20:46" />
    </NTimeline>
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
