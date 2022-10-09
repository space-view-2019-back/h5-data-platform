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
        :on-clear="clearPois"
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

<script lang="ts" setup>
import { toRaw, ref, computed, h } from "vue";
import { NDropdown, NInput, NIcon } from "naive-ui";
import { useStore } from "vuex";
import { Search } from "@vicons/ionicons5";
import { LocationOutline } from "@vicons/ionicons5";
import { getAddressList } from "@/api/search";
import mapUtils from "@/utils/mapUtils.js";
import { uniqBy } from "lodash";
import { Marker } from "leaflet";
const store = useStore();
const map = computed(() => store.state.mapOptions.map);
const searchValue = ref<string>("");
let userAddress: any[] = [];
const options = ref<any[]>([]);
let poiLayers: Array<Marker> = [];
const showDropdown = ref<boolean>(false);
let timeout: NodeJS.Timeout;

//搜索框内容变化时触发
const input = () => {
  //地理编码查询
  timeout && clearTimeout(timeout);
  timeout = setTimeout(async () => {
    let res = await getAddressList(searchValue.value);
    userAddress = [];
    if (res && res.lineData != null) {
      userAddress = res.lineData;
    } else if (res && res.pois) {
      userAddress = uniqBy(res.pois, "name").slice(0, 5);
    }
    options.value = [];
    if (userAddress.length >= 1) {
      showDropdown.value = true;
      userAddress.forEach((item) => {
        options.value.push({
          label: item.name + " , " + item.address,
          key: item.lonlat,
          icon: () => {
            return h(NIcon, null, {
              default: () => h(LocationOutline),
            });
          },
        });
      });
    } else if (searchValue.value) {
      window.$message.warning("要搜索的地址不存在 ！");
      showDropdown.value = false;
    } else {
      showDropdown.value = false;
    }
  }, 300);
};

//点击地址条目，跳转,画点标注
const goAddress = async (value: string) => {
  options.value = [];
  showDropdown.value = false;
  // mapUtils.removeDrawLayer(toRaw(map.value),);
  let lnglat = value.split(",");
  let lng = Number(lnglat[0]);
  let lat = Number(lnglat[1]);
  const layer = await mapUtils.drawMark(lng, lat, toRaw(map.value));
  poiLayers.push(layer);
  map.value.flyTo({ lng, lat }, 13, { duration: 2 });
};

//清除兴趣点图标
const clearPois = () => {
  poiLayers.forEach((marker) => {
    marker.remove();
  });
  poiLayers = [];
};
</script>

<style lang="scss" scoped>
.search {
  padding: 8px 18px;
  background-color: #00b6b6;
}
</style>
