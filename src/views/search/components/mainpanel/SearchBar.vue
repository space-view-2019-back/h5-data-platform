<template>
  <div class="search">
    <n-dropdown
      :show="showDropdown"
      @select="goAddress"
      :options="options"
      placement="bottom-start"
    >
      <n-input
        round
        v-model:value="searchValue"
        @input="input"
        type="text"
        placeholder="地址搜索"
        :clearable="true"
      >
        <template #prefix>
          <n-icon>
            <Search />
          </n-icon>
        </template>
      </n-input>
    </n-dropdown>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs, h } from "vue";
import { NDropdown, NInput, NIcon } from "naive-ui";
import { Search } from '@vicons/ionicons5'
import { LocationOutline } from "@vicons/ionicons5";
import { getAddressList } from '@/api/search'
import useMap from '@/hooks/useMap'
import mapUtils from "@/utils/mapUtils.js";

export default {
  name: "SearchBar",
  components: { NDropdown, NInput, NIcon, Search, LocationOutline },
  setup(props) {
    const { map } = useMap();
    const state = reactive({
      searchValue: null,//地址搜索关键词
      searchShow: false,
      userAddress: [],
      options: [],
      map,
      showDropdown: false,//搜索地址结果面板
      timeout: null,//地址搜索防抖
    });
    const methods = {
      //搜索框内容变化时触发
      input() {
        //地理编码查询
        clearTimeout(state.timeout)
        state.timeout = setTimeout(async () => {
          let res = await getAddressList(state.searchValue);
          state.userAddress = [];
          if (res && res.lineData != null) {
            state.userAddress = res.lineData
          } else if (res && res.pois) {
            state.userAddress = res.pois
          }
          state.options = []
          if (state.userAddress.length >= 1) {
            state.showDropdown = true
            state.userAddress.forEach(item => {
              state.options.push({
                label: item.name + ' , ' + item.address,
                key: item.lonlat,
                icon: () => {
                  return h(NIcon, null, {
                    default: () => h(LocationOutline)
                  })

                }
              })
            });
          } else if (state.searchValue) {
            window.$message.warning('要搜索的地址不存在 ！');
            state.showDropdown = false;
          } else {
            state.showDropdown = false;
          }
        }, 300)
      },
      //点击地址条目，跳转,画点标注
      goAddress(value) {
        state.options = [];
        state.showDropdown = false;
        mapUtils.removeDrawLayer(state.map);
        let lnglat = value.split(',');
        let lng = Number(lnglat[0]);
        let lat = Number(lnglat[1]);
        mapUtils.drawMark(lng, lat, state.map)
        state.map.flyTo({ lng, lat }, 13, { duration: 2 });
      }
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
.search {
  padding: 8px 18px;
  background-color: #00b6b6;
  .n-dropdown {
    background-color: pink;
  }
}
</style>
