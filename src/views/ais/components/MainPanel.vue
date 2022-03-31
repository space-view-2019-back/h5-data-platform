<template>
  <div :class="isLargeDisplay ? 'main-panel-pc' : 'main-panel-mobile'">
    <NavBar />
    <FootBar />
  </div>
</template>

<script lang="ts" setup>
import NavBar from "./NavBar.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import FootBar from './FootBar.vue';

const { isLargeDisplay } = useIsLargeDisplay();
</script>

<style lang="scss" scoped>
//pc
.main-panel-pc {
  width: 376px;
}
//mobile
.main-panel-mobile {
  // width: 98%;
  background-color: #00bfbf;
}
</style>
