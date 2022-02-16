<template>
  <div :class="isLargeDisplay ? 'container-pc' : 'container-mobile'">
    <rotation-map />
    <index-body-content />
    <index-body-case />
    <cooperation />
  </div>
</template>

<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import RotationMap from "./components/RotationMap.vue";
import IndexBodyContent from "./components/IndexBodyContent.vue";
import IndexBodyCase from "./components/IndexBodyCase.vue";
import Cooperation from "./components/Cooperation.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
const { isLargeDisplay } = useIsLargeDisplay();

</script>

<style scoped lang="scss">
//pc
//mobile
.container-mobile {
  margin-top: 48px;
}
</style>
