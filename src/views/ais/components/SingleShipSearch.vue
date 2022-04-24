<template>
  <div class="single-ship">
    <div class="single-ship-type">
      <span class="ship-ship-title">检索类型</span>
      <div>
        <n-radio-group v-model:value="searchTypeSelected" name="radiogroup">
          <n-space>
            <n-radio
              v-for="item in searchTypeOptions"
              :key="item.value"
              :value="item.value"
              >{{ item.label }}</n-radio
            >
          </n-space>
        </n-radio-group>
        <n-input
          type="text"
          :placeholder="searchTypeSelected"
          v-model:value="searchValue"
          clearable
        >
          <template #prefix>
            <n-icon>
              <Search />
            </n-icon>
          </template>
        </n-input>
      </div>
    </div>
    <div class="single-ship-footer">
      <n-button @click="deleteShip" :disabled="!hasShip">删除</n-button>
      <n-button
        type="info"
        color="#00bfbf"
        @click="updateQuery"
        :disabled="loading"
        >查询</n-button
      >
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, computed, toRaw, ref } from "vue";
import { useStore } from "vuex";
import { NInput, NButton, NRadioGroup, NSpace, NRadio, NIcon } from "naive-ui";
import { Search } from "@vicons/ionicons5";
import { getSingleShip } from "@/api/ais";
import { addAisShip } from "@/utils/aisUtils";
import { sleep } from "@/utils/asyncUtils";
import movingShipImgPath from "@/assets/img/movingShip.png";
import staticShipImgPath from "@/assets/img/staticShip.png";
import { ShipListType, MarkOptionsType } from "./typing";
import bus from "@/utils/bus";

//船舶类型
interface ShipRadioType {
  label: string;
  value: string;
}
//请求参数
interface ParamsType {
  mmsi: string;
  callSign: string;
  imo: string;
  name: string;
  [key: string]: string; // 字段扩展声明
}

const store = useStore();
const map = computed(() => store.state.mapOptions.map);
const aisShipLayer = computed(() => store.state.aisOptions.aisShipLayer);
const searchTypeOptions = reactive<ShipRadioType[]>([
  {
    value: "mmsi",
    label: "MMSI",
  },
  {
    value: "callSign",
    label: "呼号",
  },
  {
    value: "imo",
    label: "IMO",
  },
  {
    value: "name",
    label: "船名",
  },
]);
const searchTypeSelected = ref<string>("mmsi"); //已选船舶类型
const searchValue = ref<string>(""); //输入框值
let shipList: ShipListType[]; //请求的船舶数据
const loading = ref<boolean>(false); //加载状态
const hasShip = computed(() => store.state.aisOptions.hasShip); //是否已经加载了船舶数据
const markers = computed(() => store.state.aisOptions.markers); //船舶图标
//更新过滤查询结果
const updateQuery = async () => {
  if (searchValue.value.trim() === "") {
    window.$message.warning("请输入查询内容后开始！");
    return;
  }
  loading.value = true;
  if (hasShip.value) {
    deleteShip();
  }
  const params: ParamsType = {
    mmsi: "",
    callSign: "",
    imo: "",
    name: "",
  };
  params[searchTypeSelected.value] = searchValue.value.trim();
  const records: any = await getSingleShipList(params); //请求数据
  let total = records?.length || 0;
  if (total < 1) {
    window.$message.info("暂没有符合条件的船只");
    loading.value = false;
    return;
  }
  bus.$emit("closePanel", "singleShip");
  shipList = records || [];
  addShip(); //绘制船只
  store.commit("aisOptions/setHasShip", true);
  await sleep(100);
  loading.value = false;
};
//删除船舶
const deleteShip = () => {
  if (!hasShip.value) return;
  aisShipLayer.value?.clear();
  store.commit("aisOptions/setTotalShip", null);
  store.commit("aisOptions/setHasShip", false);
};

//加载船只
function addShip() {
  const Options: MarkOptionsType = {
    iconUrls: { movingShipImgPath, staticShipImgPath },
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  };
  const markersNew = addAisShip(
    toRaw(map.value),
    shipList,
    toRaw(aisShipLayer.value),
    Options
  );
  let totalShip = markersNew?.length;
  store.commit("aisOptions/setMarkers", markersNew);
  store.commit("aisOptions/setTotalShip", totalShip);
  window.$message.success(`查询成功`);
}
//请求船舶数据
function getSingleShipList(params: ParamsType) {
  return new Promise((resolve) => {
    const getShipListPromise = getSingleShip(params);
    getShipListPromise
      .then((res) => {
        console.log(res);
        if (!res || res.success !== true) {
          loading.value = false;
          window.$message.error("API接口请求失败");
          return;
        }
        const { info } = res;
        resolve(info);
      })
      .catch((e) => {
        console.log(e);
        loading.value = false;
        window.$message.error("API接口请求失败");
      });
  });
}
</script>

<style lang="scss" scoped>
.single-ship {
  .single-ship-type {
    background-color: #fff;
    color: #333;
    padding: 10px 25px;
    cursor: pointer;
    .ship-ship-title {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .n-input {
      margin-top: 20px;
    }
  }
  .single-ship-footer {
    display: flex;
    justify-content: space-around;
    align-items: center;
    background-color: #fff;
    height: 48px;
    padding: 10px 60px;
    .n-button {
      width: 84px;
    }
    .filter-footer-delete {
      cursor: pointer;
      color: rgb(51, 255, 0);
    }
  }
}
</style>
