<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { UpdateLog, Introduction } from "./Components";
</script>
<template>
  <div class="blog-container">
    <div class="flex blog-container-box">
      <div class="blog-update"><update-log></update-log></div>
      <div class="blog-introduction"><introduction></introduction></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.blog-container {
  width: 80%;
  margin: 0 auto;
  .blog-container-box {
    margin-top: 50px;
  }
  .blog-update {
    flex: 2;
    margin-right: 10px;
    border-right: 1px solid #ccc;
  }
  .blog-introduction {
    flex: 5;
    margin-left: 50px;
  }
}
</style>
