<template>
  <div :class="isLargeDisplay ? 'search-pc' : 'search-mobile'">
    <Map />
    <main-panel class="main-panel" />
    <div v-if="isLargeDisplay" class="logo">
      <img src="@/assets/img/qxsj-logo.ace19e7b.png" alt />
    </div>
    <!-- <ais class="ais-demo" /> -->
  </div>
</template>

<script>
import { useMessage, NDialog } from "naive-ui";
import Map from "@/components/Map.vue";
import MainPanel from "./components/MainPanel.vue";
import { onBeforeUnmount } from "vue";
import { useStore } from 'vuex'
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
// import Ais from "./components/Ais.vue";

export default {
  components: {
    useMessage,
    NDialog,
    Map,
    MainPanel,
    // Ais
  },
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    const store = useStore()
    onBeforeUnmount(() => {
      store.commit('mapOptions/deleteAll')
    })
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
  .ais-demo {
    position: absolute;
    right: 20px;
    top: 200px;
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
//mobile
.search-mobile {
  .main-panel {
    position: absolute;
    width: 100%;
    max-width: 420px;
    min-width: 270px;
    left: 0;
    top: 0;
    z-index: 9;
  }
  .ais-demo {
    position: absolute;
    right: 10px;
    top: 180px;
    z-index: 9;
  }
}
</style>
