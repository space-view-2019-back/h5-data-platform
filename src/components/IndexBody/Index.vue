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
  margin-bottom: 10px;
  display: flex;
  height: 420px;
  .index-body-left,
  .index-body-right {
    flex: 1;
    margin: 0 5px;
    padding: 15px;
    background-color: #ccc;
  }
}
</style>
