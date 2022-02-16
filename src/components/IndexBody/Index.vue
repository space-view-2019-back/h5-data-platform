<script setup lang="ts">
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'
const { isLargeDisplay } = useIsLargeDisplay();
</script>
<template>
  <div :class="isLargeDisplay ? 'index-body-pc' : 'index-body-mobile'">
    <div class="index-body-left">
      <slot name="left"></slot>
    </div>
    <div class="index-body-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<style scoped lang="less">
.index-body-pc {
  margin-bottom: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  .index-body-left,
  .index-body-right {
    width: 700px;
    height: 600px;
    margin: 0 3px;
    background-color: #f2f2f2;
  }
}

.index-body-mobile {
  margin: 0 6px 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  .index-body-left,
  .index-body-right {
    width: 50%;
    height: 160px;
    border-radius: 5px;
    overflow: hidden;
    background-color: #f2f2f2;
  }
  .index-body-left {
    margin-right: 6px;
  }
}
</style>
