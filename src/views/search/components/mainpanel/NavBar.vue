<template>
  <div class="header">
    <div class="header-title">
      <router-link to="/index" class="header-title-text">千星世界</router-link>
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
import { NAvatar } from "naive-ui";

export default {
  name: "NavBar",
  components: {
    NAvatar,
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
    &-text {
      font-weight: 400;
      font-size: 18px;
      color: #fff;
      text-shadow: 1px 1px 1px #666666;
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
