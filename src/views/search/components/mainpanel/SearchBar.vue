<template>
  <div class="search">
    <n-dropdown trigger="hover" @select="goAddress" :options="options" placement="bottom-start">
      <n-input
        round
        v-model:value="searchValue"
        @input="input"
        type="text"
        placeholder="地址搜索"
        :clearable="true"
      />
    </n-dropdown>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NDropdown, NInput } from "naive-ui";
import http from '@/utils/http'
import useMap from '@/hooks/useMap'
import mapUtils from "@/utils/mapUtils.js";

export default {
  name: "SearchBar",
  components: { NDropdown, NInput },
  setup(props) {
    const { map } = useMap();
    const state = reactive({
      searchValue: null,
      searchShow: false,
      userAddress: [],
      options: [],
      map
    });
    const methods = {
      //搜索框内容变化时触发
      async input() {
        //地理编码查询
        let resServer = `https://api.tianditu.gov.cn/v2/search?type=query&postStr={"keyWord":"${state.searchValue}","queryType":"7","start":0,"mapBound":"-180,-90,180,90","level":18,"count":8,"specify":156330100}&tk=d5bfee021b7bd548a4c24cd3fe22031c`;
        let res = await http.get(resServer);
        state.userAddress = [];
        if (res && res.lineData != null) {
          state.userAddress = res.lineData
        } else if (res && res.pois) {
          state.userAddress = res.pois
        }
        state.options = []
        if (state.userAddress) {
          state.userAddress.forEach(item => {
            console.log(item);
            state.options.push({ label: item.name + ',' + item.address, key: item.lonlat });
          });
        }
      },
      //点击地址条目，跳转,画点标注
      goAddress(value) {
        mapUtils.removeDrawLayer(state.map);
        let lnglat = value.split(',');
        let lng = Number(lnglat[0]);
        let lat = Number(lnglat[1]);
        mapUtils.drawMark(lng, lat, state.map)
        state.map.flyTo({ lng, lat }, 15, { duration: 1 });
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

<style lang="less" scoped>
.search {
  padding: 8px 18px;
  background-color: #00b6b6;
}
</style>
