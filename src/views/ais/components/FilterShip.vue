<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="ship-type">
        <span class="ship-type-title">船舶类型</span>
        <div>
          <n-checkbox-group v-model:value="shipTypeSelected">
            <n-space item-style="display: flex;" align="center">
              <n-checkbox
                v-for="item in shipTypeOptions"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </n-space>
          </n-checkbox-group>
        </div>
      </div>
      <n-divider />
      <div class="ship-length">
        <span class="ship-type-title">船舶长度</span>
        <div>
          <n-space justify="space-between" align="center">
            <span>最小值:</span>
            <n-input-number
              v-model:value="shipLengthRange[0]"
              :min="0"
              :max="shipLengthRange[1]"
              size="small"
            />
            <span>最大值:</span>
            <n-input-number
              v-model:value="shipLengthRange[1]"
              :min="shipLengthRange[0]"
              :max="500"
              size="small"
            />
          </n-space>
          <n-slider v-model:value="shipLengthRange" :step="1" range :min="0" :max="500" />
        </div>
      </div>
      <n-divider />
      <div class="ship-status">
        <span class="ship-type-title">船舶状态</span>
        <div>
          <n-checkbox-group v-model:value="shipStatusSelected">
            <n-space item-style="display: flex;" align="center">
              <n-checkbox value="staticShip" label="静止" />
              <n-checkbox value="movingShip" label="在航" />
            </n-space>
          </n-checkbox-group>
        </div>
      </div>
    </div>
    <div class="filter-footer">
      <n-button @click="deleteAllFilterShip" :disabled="!hasShip">删除数据</n-button>
      <n-button type="info" color="#00bfbf" @click="updateQuery" :disabled="loading">
        开始过滤
      </n-button>
    </div>
  </div>

  <n-spin :show="loading" :size="60">
    <n-alert title="" type="success"></n-alert>
    <template #description>
      数据{{ mode === "add" ? "加载" : "删除" }}中,请稍后...
    </template>
  </n-spin>

  <!-- <n-modal v-model:show="loading" :mask-closable="false" :close-on-esc="false">
    <n-card
      style="width: 200px"
      size="small"
      :bordered="false"
      role="dialog"
      aria-modal="true"
    >
      数据{{ mode === "add" ? "加载" : "删除" }}中,请稍后...
    </n-card>
  </n-modal> -->
</template>

<script lang="ts" setup>
import { computed, toRaw, ref } from "vue";
import { useStore } from "vuex";
import {
  NSlider,
  NInputNumber,
  NButton,
  NCheckboxGroup,
  NSpace,
  NCheckbox,
  NModal,
  NCard,
  NSpin,
  NAlert,
  NDivider,
} from "naive-ui";
import { getShipListApi } from "@/api/ais";
import { addAisShip, shipReclass } from "@/utils/aisUtils";
import { sleep } from "@/utils/asyncUtils";
import pakoUtil from "@/utils/pakoUtil";
import movingShipImgPath from "@/assets/img/ship-direction70.png";
import shipImgPath from "@/assets/img/ship-no-direction.png";
import { ShipListType, MarkOptionsType } from "./typing";
import bus from "@/utils/bus";
import { useMarkerCanvas } from "@/hooks/useMapUtils";

//请求参数类型
interface ParamsType {
  shipType: number[];
  shipLength: number[];
  shipStatus: string[];
}

const store = useStore();
const { hasShip, mode, loading, shipTypeOptions, initMarkersCanvas, deleteAllShip } =
  useMarkerCanvas();
const map = computed(() => store.state.mapOptions.map);
//已选船舶类型，默认全选
const shipTypeSelected = ref<number[]>(shipTypeOptions.map((item) => item.value));
//已选船舶状态，默认全选
const shipStatusSelected = ref<string[]>(["staticShip", "movingShip"]);
//已选船舶尺寸范围，默认全选
const shipLengthRange = ref<number[]>([0, 500]);

//更新过滤查询结果
const updateQuery = async () => {
  mode.value = "add";
  loading.value = true;
  await deleteAllFilterShip();
  const shipTypeReclass = shipReclass(toRaw(shipTypeSelected.value));
  const params: ParamsType = {
    shipType: shipTypeReclass,
    shipLength: toRaw(shipLengthRange.value),
    shipStatus: toRaw(shipStatusSelected.value),
  };
  const flag = requestInterrupt(params);
  if (flag) {
    loading.value = false;
    return;
  }
  const records = await getFilterShipList(params); //请求数据
  let total = records?.length || 0;
  if (total < 1) {
    window.$message.info("暂没有符合条件的船只");
    loading.value = false;
    return;
  }
  // 移动端时，查询出结果后关闭面板
  bus.$emit("closePanel");
  await sleep(100);
  const options: MarkOptionsType = {
    iconUrls: { movingShipImgPath, shipImgPath },
  };
  addShip(records as ShipListType[], options);
  map.value.eachLayer((layer: any) => {
    console.log(layer);
  });
  loading.value = false;
};

//删除船舶
const deleteAllFilterShip = async () => {
  deleteAllShip();
};

//加载船只
function addShip(shipList: ShipListType[], options: MarkOptionsType) {
  let newAisShipLayer = initMarkersCanvas();
  const markersNew = addAisShip(toRaw(map.value), shipList, newAisShipLayer, options);
  let bounds = newAisShipLayer.getBounds();
  map.value.fitBounds(bounds, {
    maxZoom: 10,
    animate: true,
  });
  let totalShip = markersNew?.length;
  store.commit("aisOptions/setAisShipLayer", newAisShipLayer);
  store.commit("aisOptions/setHasShip", true);
  store.commit("aisOptions/setMarkers", markersNew);
  store.commit("aisOptions/setTotalShip", totalShip);
  window.$message.success(`船舶过滤成功`);
}

//过滤船舶数据
async function getFilterShipList(
  params: ParamsType
): Promise<ShipListType[] | undefined> {
  try {
    const promise = await getShipListApi(params);
    let { info, status } = promise;
    if (status) {
      return JSON.parse(pakoUtil.unzip(info));
    }
  } finally {
    loading.value = false;
  }
}

//请求中断函数
function requestInterrupt(params: ParamsType) {
  if (params.shipLength[1] - params.shipLength[0] < 0) {
    window.$message.warning("船舶长度输入不规范");
    return true;
  }
  if (params.shipType.length === 0 || params.shipStatus.length === 0) {
    window.$message.warning("暂没有符合条件的船只");
    return true;
  }
}
</script>

<style lang="scss" scoped>
.filter-content {
  background-color: #fff;
  padding: 0px 15px;
  color: #333;
  padding: 15px 30px 10px 20px;

  .ship-type,
  .ship-length,
  .ship-status {
    .ship-type-title {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }
    cursor: pointer;
    .n-slider {
      margin-top: 8px;
      width: 100%;
    }
    .n-input-number {
      width: 86px;
    }
  }
  .n-divider {
    margin: 14px 0;
  }
  .n-slider {
    --fill-color: #00bfbf !important;
    --dot-border-active: #00bfbf !important;
    --fill-color-hover: #00bfbf !important;
  }
}
.filter-footer {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: #fff;
  height: 48px;
  padding: 10px 60px;
}
:deep(.n-spin-body) {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: rgba($color: #000000, $alpha: 0.4);
  transform: none;
  // .n-base-loading {
  //   position: relative;
  //   z-index: 9;
  // }
  .n-spin-description {
    color: #fff;
    font-size: 16px;
  }
}
</style>
