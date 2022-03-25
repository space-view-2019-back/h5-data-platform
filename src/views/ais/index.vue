<template>
  <div :class="isLargeDisplay ? 'search-pc' : 'search-mobile'">
    <Map />
    <main-panel class="main-panel" />
  </div>
</template>

<script>

import Map from "@/components/Map.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import NavBar from "./components/NavBar.vue";
import MainPanel from "./components/MainPanel.vue";

export default {
  components: {
    Map,
    NavBar,
    MainPanel
  },
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    return {
      isLargeDisplay,
    };
  },
};
</script>

<style lang="scss" scoped>
//PC
.search-pc {
  .main-panel {
    position: absolute;
    left: 7px;
    top: 7px;
    z-index: 9;
  }
}
//mobile
.search-mobile {
}
</style>
