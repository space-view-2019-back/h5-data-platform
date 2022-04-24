<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="product-type">
        <!-- <span>选择卫星</span> -->
        <div>
          <n-form :rules="rules" :model="formValue">
            <n-form-item label="选择卫星" path="imageType">
              <n-tree-select
                :multiple="isMultiple"
                checkable
                clearable
                check-strategy="child"
                placeholder="卫星选择"
                :value="satelliteId"
                max-tag-count="responsive"
                :options="productOptions"
                @update:value="handleProductType"
              />
            </n-form-item>
          </n-form>
        </div>
      </div>
      <!-- <div class="max-gsd">
        <span>分辨率选择</span>
        <div>
          <n-cascader
            v-model:value="gsdType"
            placeholder="分辨率选择"
            expand-trigger="click"
            :options="gsdOptions"
            @update:value="handleGsdType"
            :multiple="false"
          />
        </div>
      </div>-->
      <div class="date-range">
        <span>日期范围</span>
        <div>
          <n-config-provider :locale="zhCN" :date-locale="dateZhCN">
            <n-date-picker
              v-model:value="dateRange"
              type="daterange"
              :is-date-disabled="disablePreviousDate"
              :on-update:formatted-value="dateUpdate"
              format="yyyy-MM-dd"
              clearable
            />
          </n-config-provider>
        </div>
      </div>
      <div class="cloud-cover">
        <span>云覆盖率： &lt;{{ cloudPercent }}%</span>
        <div>
          <n-space justify="space-between" align="center">
            <n-slider
              :value="cloudPercent"
              :step="1"
              :on-update:value="updateCloudPercent"
            />
            <n-input-number
              :value="cloudPercent"
              :min="0"
              :max="100"
              size="small"
              :on-update:value="updateCloudPercent"
            />
          </n-space>
        </div>
      </div>
      <!-- <div class="area-off-nadir">
        <span>卫星方位角： &lt;{{ satelliteAzimuth }}°</span>
        <div>
          <n-slider v-model:value="satelliteAzimuth" :step="1" :max="360" />
        </div>
      </div>-->
      <!-- <div class="sun-elevation">
        <span>卫星高度角：&lt;{{ satelliteElevation }}°</span>
        <div>
          <n-slider v-model:value="satelliteElevation" :step="1" :max="90" />
        </div>
      </div>-->
      <!-- <div class="auto-selection">
        <span>自动选择</span>
        <div>
          <div>
            <n-radio
              :checked="checkedValue === 'bestCurrent'"
              @change="handleAutoChange"
              value="bestCurrent"
              name="auto-select"
            >最新影像</n-radio>
            <div class="tooltip">
              <n-tooltip trigger="hover" placement="right">
                <template #trigger>
                  <n-icon size="20" color="#4C4C4C">
                    <information-circle-outline />
                  </n-icon>
                </template>
                选择为感兴趣区域提供唯一覆盖范围的最新图像
              </n-tooltip>
            </div>
          </div>
          <div>
            <n-radio
              :checked="checkedValue === 'bestCover'"
              @change="handleAutoChange"
              value="bestCover"
              name="auto-select"
            >最少覆盖</n-radio>
            <div class="tooltip">
              <n-tooltip trigger="hover" placement="right">
                <template #trigger>
                  <n-icon size="20" color="#4C4C4C">
                    <information-circle-outline />
                  </n-icon>
                </template>
                选择要覆盖感兴趣区域的最少数量的图像
              </n-tooltip>
            </div>
          </div>
          <div>
            <n-radio
              :checked="checkedValue === 'keepCurrent'"
              @change="handleAutoChange"
              value="keepCurrent"
              name="auto-select"
            >保持当前条件</n-radio>
            <div class="tooltip">
              <n-tooltip trigger="hover" placement="right">
                <template #trigger>
                  <n-icon size="20" color="#4C4C4C">
                    <information-circle-outline />
                  </n-icon>
                </template>
                保持当前过滤条件不变
              </n-tooltip>
            </div>
          </div>
        </div>
      </div>-->
    </div>
    <div class="filter-footer">
      <n-button
        :disabled="!hasImageRecords"
        strong
        secondary
        round
        type="primary"
        @click="updateQuery"
        >更新查询结果
      </n-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  onBeforeMount,
  onBeforeUnmount,
  ref,
  computed,
  toRaw,
  watch,
  reactive,
} from "vue";
import { useStore } from "vuex";
import {
  NConfigProvider,
  NDatePicker,
  NTreeSelect,
  NSlider,
  NInputNumber,
  NButton,
  NSpace,
  zhCN,
  dateZhCN,
  NForm,
  NFormItem,
} from "naive-ui";
import mapUtils from "@/utils/mapUtils";
import { getDataList } from "@/api/search";
import { formatImageRecords, ImageRecordItem } from "@/utils/formatData";
import bus from "@/utils/bus";
import { cloneDeep } from "lodash";
import { formatProductOptions } from "@/utils/formatData";
import { getImageRecords } from "@/api/search";
interface ProductOptionsType {
  children?: ProductOptionsType[];
  key: string | number;
  label: string;
  multiple?: boolean;
  disabled?: boolean;
}
const store = useStore();
const map = computed(() => store.state.mapOptions.map);
const jsonLayerObjs = computed(() => store.state.mapOptions.jsonLayerObjs); //添加到leaflet中的image图层轮廓对象
const layerObjs = computed(() => store.state.mapOptions.layerObjs); //添加到leaflet中的影像瓦片图层对象{}
const satelliteId = computed(() => store.state.mapOptions.satelliteId); //卫星id
const cloudPercent = computed(() => store.state.mapOptions.cloudPercent); //云量
const geometryQueryParms = computed(
  () => store.getters["mapOptions/geometryQueryParms"]
); //影像几何查询参数
const dateRange = ref<null | number[] | any>(null);
const hasPolygon = computed(() => store.state.mapOptions.polygon.length > 0);
const hasImageRecords = computed(
  () => store.state.mapOptions.imageRecords.length > 0
);
const isMultiple = ref<boolean>(true);
const productOptions = ref<ProductOptionsType[]>([]);
const productOptionsCopy = ref<ProductOptionsType[]>([]);
const rules = {
  imageType: {
    required: true,
    message: "请选择卫星数据集",
    trigger: ["input", "blur"],
  },
};
const formValue = reactive({
  imageType: "",
});
//更新卫星ID
const handleProductType = (id: string[] | string | null) => {
  console.log(id);
  if (isMultiple.value) {
    //多选时,satelliteId的值为string[]或[]
    //判断是否存在单选数据
    const isOtherData = (id as string[]).some((item) => {
      return item?.split("-")[1] === "false";
    });
    if (isOtherData) {
      //存在单选数据
      id = (id as string[])[0];
      // store.commit('mapOptions/updateIsMultiple', false)
      isMultiple.value = false;
      let currentFatherKey = id.split("-")[0];
      //设置其他的不可选
      productOptions.value.forEach((item) => {
        if (item.key !== currentFatherKey) {
          item.disabled = true;
          item.children = [];
        }
      });
    } else if ((id as string[]).length > 0) {
      //多选数据,设置其他不可选
      let satelliteIdStr = (id as string[])[0];
      let currentFatherKey = satelliteIdStr.split("-")[0];
      // store.commit('mapOptions/updateIsMultiple', true)
      isMultiple.value = true;
      //设置其他的不可选
      productOptions.value.forEach((item) => {
        if (item.key !== currentFatherKey) {
          item.disabled = true;
          item.children = [];
        }
      });
    } else {
      //清空时
      resetProductOptions();
    }
  } else {
    //单选时,satelliteId的值为string或null
    if (id === null) {
      //清空时
      resetProductOptions();
    } else if (!!id) {
      //选择单选数据时候，别的数据都不可选
      // store.commit('mapOptions/updateIsMultiple', false)
      isMultiple.value = false;
      let currentFatherKey = (id as string).split("-")[0];
      //设置其他的不可选
      productOptions.value.forEach((item) => {
        if (item.key !== currentFatherKey) {
          item.disabled = true;
          item.children = [];
        }
      });
    }
  }
  formValue.imageType = id ? (id.length > 0 ? "flag" : "") : "";
  store.commit("mapOptions/updateSatelliteId", id);
};
const resetProductOptions = () => {
  isMultiple.value = true;
  productOptions.value = cloneDeep(productOptionsCopy.value);
};
//日期只能选过去的日期
const disablePreviousDate = (ts: number) => {
  return ts > Date.now();
};
//更新日期,格式化之后的日期
const dateUpdate = (formatValue: string[]) => {
  console.log(formatValue);
  store.commit("mapOptions/updateRangeOfDate", formatValue);
};
//更新云量
const updateCloudPercent = (value: number) => {
  store.commit("mapOptions/updateCloudPercent", value);
};
//更新过滤查询结果
const updateQuery = async () => {
  if (!hasPolygon.value) {
    window.$message.warning("请绘制感兴趣区域之后开始");
    return;
  }
  console.log(geometryQueryParms.value);
  store.commit("mapOptions/showFilterPanelOrNot", false); //关闭过滤面板
  bus.$emit("openTableLoading"); //显示表格加载状态
  try {
    mapUtils.removeDrawLayer(toRaw(map.value), jsonLayerObjs.value); //删除已绘制轮廓信息
    mapUtils.removeDrawLayer(toRaw(map.value), layerObjs.value); //删除已加载的瓦片图层
    store.commit("mapOptions/initFilterQuery"); //初始化查询，清空vuex中保存的相关数据
    const res: ResType = await getImageRecords(geometryQueryParms.value);
    console.log(res);
    const flag = checkRes(res);
    if (!flag) return;
    let formatImages = formatImageRecords(res.info.records); //格式化数据
    let jsonLayerObjsNew = mapUtils.addGeoJSON(formatImages, toRaw(map.value)); //加载影像外边框
    store.dispatch("mapOptions/addImageResult", {
      formatImages,
      imageTotal: res.info.total,
      jsonLayerObjsNew,
      isShowResult: true,
    });
    bus.$emit("closeTableLoading");
    window.$message.success("数据更新成功");
  } catch (error) {
    window.$message.error("数据过滤失败，请重试！");
    bus.$emit("closeTableLoading");
    store.commit("mapOptions/setShowResult", false); //关闭查询结果面板
  }
};
//判断请求返回值
interface ResType {
  info: {
    current: number;
    records: ImageRecordItem[];
    total: number;
    [key: string]: any;
  };
  success: boolean;
}
function checkRes(res: ResType) {
  if (!res.success) {
    window.$message.error("数据获取失败，请重试！");
    bus.$emit("closeTableLoading");
    return false;
  } else if (res.info.total === 0) {
    window.$message.info("该区域无数据，请选中其它区域。");
    bus.$emit("closeTableLoading");
    return false;
  } else if (!!res.info.total) {
    store.commit("mapOptions/setShowResult", true); //显示查询结果面板
    return true;
  }
}
//用于重置时，清空卫星数据种类表单验证值
watch(
  () => satelliteId.value,
  (newValue, oldValue) => {
    formValue.imageType = newValue ? (newValue.length > 0 ? "flag" : "") : "";
  },
  {
    deep: true,
  }
);
onBeforeMount(() => {
  const productOptionsPromise = getDataList();
  productOptionsPromise.then((res) => {
    productOptions.value = res?.info || [];
    formatProductOptions(productOptions.value);
    productOptionsCopy.value = cloneDeep(productOptions.value);
  });
  bus.$on("updateDateRange", () => (dateRange.value = null));
  bus.$on("resetProductOptions", resetProductOptions); //更新卫星多选状态
});
onBeforeUnmount(() => {
  bus.$off("updateDateRange");
  bus.$off("resetProductOptions"); //更新卫星多选状态
});
</script>

<style lang="scss" scoped>
.filter-content {
  background-color: #fff;
  padding: 20px 20px;
  color: #333;

  .date-range {
    cursor: pointer;
    height: 60px;
  }

  .cloud-cover {
    margin: 20px 0;
    cursor: pointer;
    height: 44px;

    .n-slider {
      width: 220px;
    }

    .n-input-number {
      width: 86px;
    }
  }

  .area-off-nadir,
  .sun-elevation {
    cursor: pointer;
    height: 44px;
  }

  .auto-selection {
    div {
      position: relative;
      cursor: pointer;
      padding: 5px 0 0 0;
    }

    .tooltip {
      display: inline-block;
      position: absolute;
      right: 20px;
      bottom: 0;
    }
  }

  .n-cascader,
  .n-date-picker {
    margin: 5px;
  }

  .n-slider {
    --fill-color: #00bfbf !important;
    --dot-border-active: #00bfbf !important;
    --fill-color-hover: #00bfbf !important;
  }
}

.filter-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  padding-bottom: 8px;

  .n-button {
    color: #fff;
    font-size: 16px;
    width: 200px;
    background-color: #00aaaa;

    &:hover {
      color: #ddd;
      background-color: #009c9c;
    }
  }
}
</style>
