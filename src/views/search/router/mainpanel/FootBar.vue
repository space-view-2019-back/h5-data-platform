<template>
  <div class="footbar">
    <div
      class="interest-area"
      @click="isIntArea"
      :class="[isDrawPanel ? 'active' : 'notactive']"
    >
      <n-icon size="22">
        <draw-polygon/>
      </n-icon>
      <span>选择区域</span>
    </div>
    <div
      class="filter"
      @click="isFilter"
      :class="[isFilterPanel ? 'active' : 'notactive']"
    >
      <n-icon size="18">
        <Filter/>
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
import { reactive, onMounted, toRefs, computed } from "vue";
import { useStore } from "vuex";
import { NIcon } from "naive-ui";
import { DrawPolygon, Filter } from '@vicons/fa'
import DrawPanel from "./DrawPanel.vue";
import FilterPanel from "./FilterPanel.vue";

export default {
  name: "FootBar",
  components: {
    NIcon,
    DrawPanel,
    FilterPanel,
    DrawPolygon,
    Filter
  },
  setup(props) {
    const store = useStore();
    const isDrawPanel = computed(() => store.state.mapOptions.isDrawPanel);
    const isFilterPanel = computed(() => store.state.mapOptions.isFilterPanel);
    const state = reactive({
      isDrawPanel,
      isFilterPanel,
    });
    const methods = {
      //选择区域
      isIntArea() {
        store.commit('mapOptions/toggleShowDrawPanel');
      },
      //过滤条件
      isFilter() {
        store.commit('mapOptions/toggleShowFilterPanel');
      },
      //选择绘制工具之后，隐藏绘制面板
      isShowDrawpanel() {
        store.commit('mapOptions/hiddenShowDrawPanel', false);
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
  height: 40px;
  padding: 8px 0px 1px 30px;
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
    height: 30px;
    line-height: 30px;
    padding: 5px 10px 0px 10px;
  }
  .filter {
    margin-left: 50px;
    cursor: pointer;
    width: 90px;
    height: 30px;
    line-height: 30px;
    padding: 5px 10px 0px 10px;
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
    color: #ddd;
  }
}

.drawpanel {
  background-color: #fff;
  padding: 18px 15px;
}
</style>
