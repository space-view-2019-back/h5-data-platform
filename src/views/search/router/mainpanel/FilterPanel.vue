<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="product-type">
        <span>选择卫星</span>
        <div>
          <n-cascader
            v-model:value="productType"
            placeholder="卫星选择"
            expand-trigger="click"
            :options="productOptions"
            @update:value="handleProductType"
            :multiple="true"
            max-tag-count="responsive"
          />
        </div>
      </div>
      <div class="max-gsd">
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
      </div>
      <div class="date-range">
        <label for>日期范围</label>
        <div>
          <n-date-picker v-model:value="dateRange" type="daterange" clearable />
        </div>
      </div>
      <div class="cloud-cover">
        <span>云覆盖率： &lt;{{ cloudCover }}%</span>
        <div>
          <n-slider v-model:value="cloudCover" :step="1" />
        </div>
      </div>
      <div class="area-off-nadir">
        <span>卫星方位角： &lt;{{ satelliteAzimuth }}°</span>
        <div>
          <n-slider v-model:value="satelliteAzimuth" :step="1" :max="360" />
        </div>
      </div>
      <div class="sun-elevation">
        <span>卫星高度角：&lt;{{ satelliteElevation }}°</span>
        <div>
          <n-slider v-model:value="satelliteElevation" :step="1" :max="90" />
        </div>
      </div>
      <div class="auto-selection">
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
      </div>
    </div>
    <div class="filter-footer">
      <n-button strong secondary round type="primary" @click="filterImageRecords">更新查询结果</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs, computed } from "vue";
import { useStore } from "vuex";
import {
  NIcon,
  NInput,
  NDatePicker,
  NCascader,
  NSlider,
  NRadio,
  NTooltip,
  NButton,
} from "naive-ui";
import { InformationCircleOutline } from '@vicons/ionicons5'
import mapUtils from "@/utils/mapUtils";

export default {
  name: "FilterPanel",
  components: {
    NIcon,
    NInput,
    NDatePicker,
    NCascader,
    NSlider,
    NRadio,
    NTooltip,
    NButton,
    InformationCircleOutline
  },
  setup(props) {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const imageRecords = computed(() => store.state.mapOptions.imageRecords);
    const imageRecordsByFilter = computed(() => store.state.mapOptions.imageRecordsByFilter);
    const jsonLayerObjs = computed(() => store.state.mapOptions.jsonLayerObjs);
    const jsonLayerObjsByFilter = computed(() => store.state.mapOptions.jsonLayerObjsByFilter);
    const state = reactive({
      map,
      productType: [],
      gsdType: "any",
      productOptions: [
        {
          value: "HAISI",
          label: "海丝一号(HAISI)",
          disabled: false,
        },
        {
          value: "XMU",
          label: "海丝二号(XMU)",
          disabled: false,
        },
        {
          value: "Susat",
          label: "苏丹一号(Susat)",
          disabled: false,
        },
        {
          value: "BNU",
          label: "京师一号(BNU)",
          disabled: false,
        },
        {
          value: "YW",
          label: "仰望一号(YW)",
          disabled: false,
        },
        {
          value: "QX",
          label: "无锡号(QX)",
          disabled: false,
        }
      ],
      gsdOptions: [
        {
          value: "any",
          label: "任意分辨率",
          disabled: false,
        },
        {
          value: "lt40",
          label: "小于0.4米",
          disabled: false,
        },
        {
          value: "lt60",
          label: "小于0.6米",
          disabled: false,
        },
      ],
      dateRange: [1183135260000, Date.now()],
      cloudCover: 30,
      satelliteAzimuth: 360,
      satelliteElevation: 90,
      checkedValue: "keepCurrent",
      imageRecords,////查询影像结果数据
      imageRecordsByFilter,//过滤后的影像查询结果
      jsonLayerObjs,//添加到leaflet中的image图层轮廓对象
      jsonLayerObjsByFilter,//只存储删掉之后的image图层轮廓对象
    });
    const methods = {
      handleProductType(args) {
        console.log(args);
      },
      handleGsdType(args) {
        console.log(args);
      },
      handleAutoChange(e) {
        state.checkedValue = e.target.value;
        console.log(state.checkedValue);
      },
      //过滤查询结果
      filterImageRecords() {
        let filterParams = {
          productType: state.productType,
          dateRange: state.dateRange,
          cloudCover: state.cloudCover,
          satelliteAzimuth: state.satelliteAzimuth,
          satelliteElevation: state.satelliteElevation,
        }
        store.commit('mapOptions/filterImageRecords', filterParams);
        let jsonLayerObjsByFilter = mapUtils.filterJsonLayer(state.map, state.jsonLayerObjs, state.jsonLayerObjsByFilter, state.imageRecordsByFilter)
        store.commit('mapOptions/updateJsonLayerObjsByFilter', jsonLayerObjsByFilter);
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
.filter-content {
  background-color: #fff;
  padding: 10px 15px;
  color: #333;
  .product-type,
  .image-type,
  .max-gsd,
  .date-range {
    padding: 5px 10px 0 0;
    cursor: pointer;
    height: 60px;
  }
  .cloud-cover {
    padding: 10px 0 0 0;
    cursor: pointer;
    height: 44px;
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
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #00bfbf;
  .n-button {
    color: #fff;
    font-size: 16px;
    width: 200px;
    background-color: #00aaaa;
  }
  .n-button:hover {
    width: 200px;
    color: #ddd;
    background-color: #009c9c;
  }
}
</style>
