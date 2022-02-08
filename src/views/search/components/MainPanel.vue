<template>
  <div class="main-panel">
    <NavBar />
    <SearchBar />
    <FootBar />
    <div class="results-panel">
      <ResultsPanel />
    </div>
  </div>
</template>

<script lang="ts">
import { reactive, onMounted, toRefs } from "vue";
import NavBar from "./mainpanel/NavBar.vue";
import FootBar from "./mainpanel/FootBar.vue";
import SearchBar from "./mainpanel/SearchBar.vue";
import ResultsPanel from "./mainpanel/ResultsPanel.vue";

export default {
  components: { FootBar, SearchBar, ResultsPanel, NavBar },
  name: "MainPanel",
  setup() {
    const state = reactive({});
    const methods = {};
    onMounted(() => { });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.main-panel {
  width: 376px;
  background-color: #00bfbf;
  .results-panel {
    position: absolute;
    left: 0;
    top: 147px;
    width: 376px;
    z-index: -1;
  }
}
</style>
