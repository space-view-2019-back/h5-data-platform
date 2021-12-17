<template>
  <div class="main-panel">
    <NavBar />
    <SearchBar />
    <FootBar />
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import NavBar from "./mainpanel/NavBar.vue";
import FootBar from "./mainpanel/FootBar.vue";
import SearchBar from "./mainpanel/SearchBar.vue";

export default {
  components: { NavBar, FootBar, SearchBar },
  name: "MainPanel",
  setup(props) {
    const state = reactive({});
    const methods = {};
    onMounted(() => {});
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
  background-color: rgba(0, 0, 0, 0.781);
}
</style>
