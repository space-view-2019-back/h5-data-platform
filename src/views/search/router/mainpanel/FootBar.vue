<template>
  <div class="footbar">
    <div
      class="interest-area"
      @click="isIntArea"
      :class="[isDrawPanel ? 'active' : 'notactive']"
    >
      <n-icon size="22">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 448 512"
        >
          <path
            d="M384 352c-.35 0-.67.1-1.02.1l-39.2-65.32c5.07-9.17 8.22-19.56 8.22-30.78s-3.14-21.61-8.22-30.78l39.2-65.32c.35.01.67.1 1.02.1c35.35 0 64-28.65 64-64s-28.65-64-64-64c-23.63 0-44.04 12.95-55.12 32H119.12C108.04 44.95 87.63 32 64 32C28.65 32 0 60.65 0 96c0 23.63 12.95 44.04 32 55.12v209.75C12.95 371.96 0 392.37 0 416c0 35.35 28.65 64 64 64c23.63 0 44.04-12.95 55.12-32h209.75c11.09 19.05 31.49 32 55.12 32c35.35 0 64-28.65 64-64c.01-35.35-28.64-64-63.99-64zm-288 8.88V151.12A63.825 63.825 0 0 0 119.12 128h208.36l-38.46 64.1c-.35-.01-.67-.1-1.02-.1c-35.35 0-64 28.65-64 64s28.65 64 64 64c.35 0 .67-.1 1.02-.1l38.46 64.1H119.12A63.748 63.748 0 0 0 96 360.88zM272 256c0-8.82 7.18-16 16-16s16 7.18 16 16s-7.18 16-16 16s-16-7.18-16-16zM400 96c0 8.82-7.18 16-16 16s-16-7.18-16-16s7.18-16 16-16s16 7.18 16 16zM64 80c8.82 0 16 7.18 16 16s-7.18 16-16 16s-16-7.18-16-16s7.18-16 16-16zM48 416c0-8.82 7.18-16 16-16s16 7.18 16 16s-7.18 16-16 16s-16-7.18-16-16zm336 16c-8.82 0-16-7.18-16-16s7.18-16 16-16s16 7.18 16 16s-7.18 16-16 16z"
            fill="currentColor"
          ></path>
        </svg>
      </n-icon>
      <span>选择区域</span>
    </div>
    <div
      class="filter"
      @click="isFilter"
      :class="[isFilterPanel ? 'active' : 'notactive']"
    >
      <n-icon size="22">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 32 32"
        >
          <path
            d="M18 28h-4a2 2 0 0 1-2-2v-7.59L4.59 11A2 2 0 0 1 4 9.59V6a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v3.59a2 2 0 0 1-.59 1.41L20 18.41V26a2 2 0 0 1-2 2zM6 6v3.59l8 8V26h4v-8.41l8-8V6z"
            fill="currentColor"
          ></path>
        </svg>
      </n-icon>
      <span>过滤条件</span>
    </div>
  </div>
  <!-- 选择区域面板 -->
  <div class="drawpanel" v-show="isDrawPanel" @click="isShowDrawpanel">
    <DrawPanel />
  </div>
  <div class="filterpanel" v-show="isFilterPanel">
    <FilterPanel />
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NIcon } from "naive-ui";
import DrawPanel from "./DrawPanel.vue";
import FilterPanel from "./FilterPanel.vue";

export default {
  name: "FootBar",
  components: {
    NIcon,
    DrawPanel,
    FilterPanel,
  },
  setup(props) {
    const state = reactive({
      isDrawPanel: false,
      isFilterPanel: false,
    });
    const methods = {
      isIntArea() {
        state.isFilterPanel = false;
        state.isDrawPanel = !state.isDrawPanel;
      },
      isFilter() {
        state.isDrawPanel = false;
        state.isFilterPanel = !state.isFilterPanel;
      },
      isShowDrawpanel() {
        state.isDrawPanel = false;
      },
    };
    onMounted(() => {});
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.footbar {
  color: #fff !important;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 48px;
  padding: 0 0 0 16px;
  -webkit-touch-callout: none; /* iOS Safari */
  -webkit-user-select: none; /* Chrome/Safari/Opera */
  -khtml-user-select: none; /* Konqueror */
  -moz-user-select: none; /* Firefox */
  -ms-user-select: none; /* Internet Explorer/Edge */
  user-select: none; /* Non-prefixed version, currently
  not supported by any browser */
  .interest-area {
    cursor: pointer;
    width: 90px;
    padding: 5px 10px;
  }
  .filter {
    margin-left: 50px;
    cursor: pointer;
    width: 90px;
    padding: 5px 10px;
  }
  .active {
    border-bottom: 2px solid orange;
  }
  .notactive {
    border-bottom: 2px solid transparent;
  }
  span {
    position: relative;
    left: 5px;
    bottom: 5px;
  }
  .interest-area:hover,
  .filter:hover {
    color: #2edb7c;
  }
}

.drawpanel {
  background-color: #fff;
  padding: 18px 15px;
}
</style>
