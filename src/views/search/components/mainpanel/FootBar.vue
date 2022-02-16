<template>
  <div class="footbar">
    <div class="interest-area" @click="isIntArea" :class="[isDrawPanel ? 'active' : 'notactive']">
      <n-icon size="22">
        <draw-polygon />
      </n-icon>
      <span>选择区域</span>
    </div>
    <div class="filter" @click="isFilter" :class="[isFilterPanel ? 'active' : 'notactive']">
      <n-icon size="18">
        <Filter />
      </n-icon>
      <span>过滤条件</span>
    </div>
  </div>
  <!-- 选择区域面板 -->
  <n-collapse-transition class="drawpanel" v-show="isDrawPanel">
    <DrawPanel />
  </n-collapse-transition>
  <!-- 过滤查询面板 -->
  <n-collapse-transition class="filterpanel" v-show="isFilterPanel">
    <FilterPanel />
  </n-collapse-transition>
</template>

<script>
import { reactive, onMounted, toRefs, computed } from "vue";
import { useStore } from "vuex";
import { NIcon, NCollapseTransition } from "naive-ui";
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
    Filter,
    NCollapseTransition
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
    };
    onMounted(() => { });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.footbar {
  color: #fff !important;
  display: flex;
  // align-items: center;
  height: 45px;
  .interest-area {
    height: 100%;
    // background-color: purple;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    &:hover {
      color: #ddd;
    }
  }
  .filter {
    height: 100%;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    &:hover {
      color: #ddd;
    }
  }
  .active {
    border-bottom: 2px solid orange;
  }
  .notactive {
    border-bottom: 2px solid transparent;
  }
}

.drawpanel {
  background-color: #fff;
  // padding: 10px 0 0 0;
}
</style>
