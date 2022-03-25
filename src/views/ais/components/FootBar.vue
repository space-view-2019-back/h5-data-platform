<template>
  <div class="footbar">
    <div class="interest-area" @click="isIntArea" :class="[isDrawPanel ? 'active' : 'notactive']">
      <n-icon size="16">
        <Ship />
      </n-icon>
      <span>显示船位</span>
    </div>
    <div class="filter" @click="isFilter" :class="[isFilterPanel ? 'active' : 'notactive']">
      <n-icon size="16">
        <Filter />
      </n-icon>
      <span>船只过滤</span>
    </div>
    <div class="filter" @click="isFilter" :class="[isFilterPanel ? 'active' : 'notactive']">
      <n-icon size="16">
        <Search />
      </n-icon>
      <span>单船检索</span>
    </div>
    <div class="filter" @click="isFilter" :class="[isFilterPanel ? 'active' : 'notactive']">
      <n-icon size="16" color="#fff">
        <svg t="1646300462131" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M843.776 761.856H180.224c-16.384 0-30.72-12.288-30.72-30.72v-12.288c0-16.384 12.288-30.72 30.72-30.72h129.024c20.48 0 38.912-16.384 38.912-38.912s-16.384-34.816-36.864-34.816H180.224c-59.392 0-106.496 47.104-106.496 106.496v12.288c0 59.392 47.104 106.496 106.496 106.496h661.504c16.384 0 30.72 12.288 30.72 30.72v10.24c0 16.384-12.288 30.72-30.72 30.72H294.912c-20.48 0-38.912 16.384-38.912 38.912 0 20.48 16.384 38.912 38.912 38.912h546.816c59.392 0 106.496-47.104 106.496-106.496v-12.288c2.048-61.44-47.104-108.544-104.448-108.544z"
          />
          <path
            d="M512 36.864c-137.216 0-247.808 110.592-247.808 247.808S432.128 663.552 512 663.552c102.4 0 247.808-241.664 247.808-378.88S647.168 36.864 512 36.864zM512 409.6c-69.632 0-126.976-57.344-126.976-126.976s57.344-126.976 126.976-126.976 126.976 57.344 126.976 126.976S581.632 409.6 512 409.6z"
          />
        </svg>
      </n-icon>
      <span>轨迹查询</span>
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
import { reactive, toRefs, computed } from "vue";
import { useStore } from "vuex";
import { NIcon, NCollapseTransition } from "naive-ui";
import { DrawPolygon } from '@vicons/fa'
import { Search } from "@vicons/ionicons5";
import { Ship, Filter } from '@vicons/tabler'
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
    NCollapseTransition,
    Search,
    Ship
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
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.footbar {
  background-color: #00b6b6;
  color: #fff !important;
  display: flex;
  // align-items: center;
  border-top: 1px solid #eee;
  height: 40px;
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
    border-right: 1px dotted #fff;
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
    border-right: 1px dotted #fff;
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
