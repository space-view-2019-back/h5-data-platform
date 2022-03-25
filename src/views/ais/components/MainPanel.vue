<template>
  <div :class="isLargeDisplay ? 'main-panel-pc' : 'main-panel-mobile'">
    <NavBar />
    <FootBar />
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import NavBar from "./NavBar.vue";
import SearchBar from "./SearchBar.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import FootBar from './FootBar.vue';
export default {
  components: { NavBar, SearchBar, FootBar },
  name: "MainPanel",
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    onMounted(() => { });
    return {
      isLargeDisplay,
    };
  },
};
</script>

<style lang="scss" scoped>
//pc
.main-panel-pc {
  width: 376px;
  background-color: #00bfbf;
}
//mobile
.main-panel-mobile {
  // width: 98%;
  background-color: #00bfbf;
}
</style>
