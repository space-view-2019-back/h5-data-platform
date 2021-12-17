<template>
  <Map />
  <MainPanel class="main-panel" />
  <div class="logo">
    <img src="@/assets/img/qxsj-logo.ace19e7b.png" alt="" />
  </div>
</template>

<script>
import { useMessage, NDialog } from "naive-ui";
import Map from "./router/Map.vue";
import MainPanel from "./router/MainPanel.vue";
export default {
  components: {
    useMessage,
    NDialog,
    Map,
    MainPanel,
  },
};
</script>

<style lang="less" scoped>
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
.test {
  position: relative;
  right: 100px;
  top: 20px;
}
</style>
