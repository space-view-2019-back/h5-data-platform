<template>
  <div :class="isLargeDisplay ? 'main-panel-pc' : 'main-panel-mobile'">
    <NavBar />
    <SearchBar />
    <FootBar />
    <div class="results-panel">
      <ResultsPanel />
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import NavBar from "./mainpanel/NavBar.vue";
import FootBar from "./mainpanel/FootBar.vue";
import SearchBar from "./mainpanel/SearchBar.vue";
import ResultsPanel from "./mainpanel/ResultsPanel.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
export default {
  components: { FootBar, SearchBar, ResultsPanel, NavBar },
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
  .results-panel {
    position: absolute;
    left: 0;
    top: 143px;
    width: 376px;
    z-index: -1;
  }
}
//mobile
.main-panel-mobile {
  // width: 98%;
  background-color: #00bfbf;
  .results-panel {
    position: absolute;
    left: 0;
    top: 143px;
    width: 98%;
    margin-left: 1%;
    z-index: -1;
  }
}
</style>
