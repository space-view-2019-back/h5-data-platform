<template>
  <div :class="isLargeDisplay ? 'banner-pc' : 'banner-mobile'">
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
</template>

<script setup lang="ts">
import { NCarousel } from "naive-ui";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';

const { isLargeDisplay } = useIsLargeDisplay();

</script>

<style lang="scss" scoped>
//pc
.banner-pc {
  margin-bottom: 6px;
  .carousel-img {
    width: 100%;
    height: 320px;
    object-fit: cover;
  }
}
//mobile
.banner-mobile {
  margin-bottom: 2px;
  .carousel-img {
    width: 100%;
    height: 150px;
    object-fit: cover;
  }
}
</style>