<template>
  <div class="header">
    <div class="header-title">
      <router-link to="/index" class="header-title-text">
        <n-icon size="28">
          <home-outline />
        </n-icon>
      </router-link>
    </div>
    <div class="header-help">
      <span class="header-help-item">反馈</span>
      <span>|</span>
      <span class="header-help-item">帮助</span>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { HomeOutline } from '@vicons/ionicons5'
import { NIcon } from "naive-ui";

export default {
  name: "NavBar",
  components: {
    NIcon,
    HomeOutline
  },
  setup(props) {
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

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 20px;
  height: 38px;
  &-title {
    cursor: pointer;
    margin-top: 6px;
    &-text {
      color: #fff;
    }
  }
  .header-help {
    display: flex;
    justify-content: space-between;
    color: #fff;
    width: 80px;
    &-item {
      color: #fff;
      font-size: 14px;
      cursor: pointer;
      &:hover {
        color: #ddd;
      }
    }
  }
}
</style>
