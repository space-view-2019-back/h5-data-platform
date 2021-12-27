<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NCarousel } from "naive-ui";
import IndexBody from "@/components/IndexBody/Index.vue";
</script>
<template>
  <div class="container">
    <div class="banner">
      <n-carousel trigger="hover">
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel1.jpeg"
        />
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel2.jpeg"
        />
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel3.jpeg"
        />
        <img
          class="carousel-img"
          src="https://naive-ui.oss-cn-beijing.aliyuncs.com/carousel-img/carousel4.jpeg"
        />
      </n-carousel>
    </div>
    <div class="index-body">
      <index-body></index-body>
    </div>
  </div>
</template>

<style scoped>
.carousel-img {
  width: 100%;
  height: 320px;
  object-fit: cover;
}
</style>
