<template>
  <div class="search">
    <Map />
    <MainPanel class="main-panel" />
    <div class="logo">
      <img src="@/assets/img/qxsj-logo.ace19e7b.png" alt />
    </div>
  </div>
</template>

<script lang="ts">
import { useMessage, NDialog } from "naive-ui";
import Map from "./components/Map.vue";
import MainPanel from "./components/MainPanel.vue";
import { onBeforeUnmount } from "vue";
import { useStore } from 'vuex'

export default {
  components: {
    useMessage,
    NDialog,
    Map,
    MainPanel,
  },
  setup() {
    const store = useStore()
    onBeforeUnmount(() => {
      store.commit('mapOptions/deleteAll')
    })
    return {
    };
  },
};
</script>

<style lang="less" scoped>
.search {
  .main-panel {
    position: absolute;
    left: 7px;
    top: 7px;
    z-index: 9;
  }
  .logo {
    position: absolute;
    right: 20px;
    top: 0px;
    z-index: 9;
    img {
      width: 80px;
      height: 80px;
    }
  }
}
</style>
