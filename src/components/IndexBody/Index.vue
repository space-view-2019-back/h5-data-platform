<script setup lang="ts">
// import { defineComponent, ref, reactive } from "vue";
</script>
<template>
  <div class="index-body">
    <div class="index-body-left">
      <slot name="left"></slot>
    </div>
    <div class="index-body-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<style scoped lang="less">
.index-body {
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
</style>
