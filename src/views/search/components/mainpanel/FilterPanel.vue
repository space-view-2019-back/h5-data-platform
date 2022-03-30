<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="product-type">
        <span>选择卫星</span>
        <div>
          <!-- <n-cascader
            v-model:value="productType"
            placeholder="卫星选择"
            expand-trigger="click"
            :options="productOptions"
            @update:value="handleProductType"
            :multiple="false"
            max-tag-count="responsive"
          />-->
          <n-tree-select
            v-model:value="satelliteId"
            check-strategy="child"
            placeholder="卫星选择"
            checkable
            clearable
            :options="productOptions"
            @update:value="handleProductType"
          />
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
        <label for>日期范围</label>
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
            <n-slider v-model:value="cloudPercent" :step="1" :on-update:value="updateCloudPercent" />
            <n-input-number v-model:value="cloudPercent" :min="0" :max="100" size="small" />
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
      <n-button strong secondary round type="primary" @click="updateQuery">更新查询结果</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onBeforeMount, onBeforeUnmount, toRefs, computed, watch, toRaw } from "vue";
import { useStore } from "vuex";
import {
  NIcon,
  NInput,
  NConfigProvider,
  NDatePicker,
  NTreeSelect,
  NCascader,
  NSlider,
  NInputNumber,
  NRadio,
  NTooltip,
  NButton,
  NSpace,
  zhCN,
  dateZhCN,
} from "naive-ui";
import { InformationCircleOutline } from '@vicons/ionicons5'
import globalVariable from "@/utils/globalVariable";
import mapUtils from "@/utils/mapUtils";
import { getDataList } from "@/api/search";
import { formatImageRecords } from '@/utils/formatData'
import http from '@/utils/http'
import bus from "@/utils/bus";

export default {
  name: "FilterPanel",
  components: {
    NIcon,
    NInput,
    NConfigProvider,
    NDatePicker,
    NTreeSelect,
    NCascader,
    NSlider,
    NInputNumber,
    NRadio,
    NTooltip,
    NButton,
    InformationCircleOutline,
    NSpace
  },
  setup(props) {
    const store = useStore();
    const map = computed(() => store.state.mapOptions.map);
    const imageRecords = computed(() => store.state.mapOptions.imageRecords);
    const imageRecordsByFilter = computed(() => store.state.mapOptions.imageRecordsByFilter);
    const jsonLayerObjs = computed(() => store.state.mapOptions.jsonLayerObjs);//添加到leaflet中的image图层轮廓对象
    const layerObjs = computed(() => store.state.mapOptions.layerObjs);//添加到leaflet中的影像瓦片图层对象{}
    const jsonLayerObjsByFilter = computed(() => store.state.mapOptions.jsonLayerObjsByFilter);
    const satelliteIdRef = computed(() => store.state.mapOptions.satelliteId);//卫星id
    const cloudPercentRef = computed(() => store.state.mapOptions.cloudPercent);//云量
    const geometryQueryParms = computed(() => store.getters["mapOptions/geometryQueryParms"]);//影像几何查询参数
    const state = reactive({
      map,
      satelliteId: null,//已选卫星产品种类
      gsdType: "any",//分辨率
      productOptions: null,//产品数据集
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
      // dateRange: [1183135260000, Date.now()],//默认日期范围，时间戳
      dateRange: null,//默认日期范围，时间戳
      formatDate: [],//格式化之后的日期格式
      cloudPercent: 100,
      satelliteAzimuth: 360,
      satelliteElevation: 90,
      checkedValue: "keepCurrent",
      imageRecords,////查询影像结果数据
      imageRecordsByFilter,//过滤后的影像查询结果
      jsonLayerObjsByFilter,//只存储删掉之后的image图层轮廓对象
    });
    const methods = {
      //更新卫星ID
      handleProductType(satelliteId) {
        console.log(satelliteId)
        store.commit('mapOptions/updateSatelliteId', satelliteId)
      },
      //日期只能选过去的日期
      disablePreviousDate(ts) {
        return ts > Date.now();
      },
      //更新日期
      dateUpdate(formatValue) {
        console.log(formatValue)
        state.formatDate = formatValue
        store.commit('mapOptions/updateRangeOfDate', formatValue)
      },
      //更新云量
      updateCloudPercent(value) {
        state.cloudPercent = value
        store.commit('mapOptions/updateCloudPercent', value)
      },
      handleGsdType(args) {
        console.log(args);
      },
      handleAutoChange(e) {
        state.checkedValue = e.target.value;
        console.log(state.checkedValue);
      },
      //更新过滤查询结果
      async updateQuery() {
        console.log(geometryQueryParms.value);
        bus.$emit('openTableLoading')//显示表格加载状态
        const url = globalVariable.baseUrl.dataPlatform + '/search'
        try {
          store.commit('mapOptions/initPageQuery');//初始化查询，清空vuex中保存的相关数据
          const images = await http.post(url, geometryQueryParms.value)
          console.log(images);
          store.commit('mapOptions/toggleShowFilterPanel', false);//关闭过滤面板
          if (images.info.records.length === 0) {
            window.$message.warning('数据更新成功,没有满足过滤条件的数据！')
            store.commit('mapOptions/toggleShowResult', false);//关闭查询结果面板
          } else {
            store.commit('mapOptions/toggleShowResult', true);//显示查询结果面板
          }
          mapUtils.removeDrawLayer(state.map, jsonLayerObjs.value)//删除已绘制轮廓信息
          mapUtils.removeDrawLayer(state.map, layerObjs.value)//删除已加载的瓦片图层
          let formatImages = formatImageRecords(images.info.records);//格式化数据
          // console.log(formatImages);
          let jsonLayerObjsNew = mapUtils.addGeoJSON(formatImages, toRaw(state.map))//加载影像外边框
          store.commit('mapOptions/updateImageTotal', images.info.total);//更新影像总数
          store.commit('mapOptions/addImageRecords', formatImages);//更新影像存储结果，刷新表格
          store.commit('mapOptions/addJsonLayerObjs', jsonLayerObjsNew);//存储影像外边框数据，并显示外边框
          bus.$emit('closeTableLoading')
          window.$message.success('数据更新成功')
        } catch (error) {
          window.$message.error('数据过滤失败，请重试！')
          bus.$emit('closeTableLoading')
          store.commit('mapOptions/toggleShowResult', false);//关闭查询结果面板
        }
      }
    };
    watch(satelliteIdRef, (newValue) => {
      state.satelliteId = newValue
    })
    watch(cloudPercentRef, (newValue) => {
      state.cloudPercent = newValue
    })
    onBeforeMount(() => {
      const productOptionsPromise = getDataList();
      productOptionsPromise.then(res => {
        state.productOptions = res?.info || [];
        state.satelliteId = '9';
      })
      bus.$on("updateDateRange", () => state.dateRange = null)
    });
    onBeforeUnmount(() => {
      bus.$off("updateDateRange");
    });
    return {
      zhCN,
      dateZhCN,
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.filter-content {
  background-color: #fff;
  padding: 20px 15px;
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
    .n-slider {
      width: 240px;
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
  background-color: #00bfbf;
  height: 48px;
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
