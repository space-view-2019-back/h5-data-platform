<template>
  <!-- 影像搜索结果表格 -->
  <n-collapse-transition class="results-panel" v-if="isShowResult" :show="isFoldResult">
    <div class="table">
      <n-data-table
        ref="table"
        @update:checked-row-keys="handleCheck"
        :columns="columns"
        :data="imageRecords"
        :pagination="pagination"
        striped
        flex-height
      ></n-data-table>
    </div>
    <div class="download">
      <n-button round color="#00BFBF" @click="download">下载</n-button>
    </div>
  </n-collapse-transition>
  <!-- 折叠结果开关 -->
  <div
    class="fold-results"
    v-if="isShowResult"
    @click="toggleFoldResults"
  >{{ isFoldResult ? '↑↑↑ 折叠结果' : '↓↓↓ 展开结果' }}</div>
  <!-- 蒙板 -->
  <div class="results-panel-overlay" v-show="isDrawPanel || isFilterPanel"></div>
  <!-- 点击搜索后的加载动画 -->
  <div v-show="isLoading" class="load-overlay">
    <n-spin size="large" />
  </div>
</template>

<script>
import { reactive, onMounted, toRefs, computed, h } from "vue";
import { useStore } from "vuex";
import { NDataTable, NButton, NCollapseTransition, NSpin } from "naive-ui";
import useMap from '@/hooks/useMap'

export default {
  name: "ResultsPanel",
  components: {
    NDataTable,
    NButton,
    NCollapseTransition,
    NSpin
  },
  setup(props) {
    const { map } = useMap();
    const store = useStore();
    const isShowResult = computed(() => store.state.mapOptions.isShowResult);
    const isDrawPanel = computed(() => store.state.mapOptions.isDrawPanel);
    const isFilterPanel = computed(() => store.state.mapOptions.isFilterPanel);
    const isLoading = computed(() => store.state.mapOptions.isLoading);
    const imageRecords = computed(() => store.state.mapOptions.imageRecords);
    const state = reactive({
      map,//leaflet地图实例
      isShowResult,//是否显示影像搜索结果面板
      isDrawPanel,//是否激活选择区域面板
      isFilterPanel,//是否激活过滤条件面板
      isLoading,//是否显示加载标志
      imageRecords,////查询影像结果数据
      isFoldResult: true,//是否折叠搜索结果
      checkedImageKeys: [],
      pagination: { pageSize: 20, pageSlot: 6 },
      columns: [
        {
          type: "selection",
          fixed: "left",
        },
        {
          type: 'expand',
          renderExpand: (row) => {
            // return '123'
            return h(
              NDataTable,
              {
                columns: [{
                  title: 'Name',
                  key: 'name',
                  className: 'name'
                },
                {
                  title: 'Value',
                  key: 'value',
                  className: 'value'
                }],
                data: row.metadata,
                size: 'small',
                singleLine: false,
                class: 'metadataTabel'
              }
            )
          }
        },
        {
          title: "数据集",
          key: "satelliteEnName",
          width: 60,
          fixed: "left",
          sorter: 'default'
        },
        {
          title: "日期",
          key: "date",
          width: 70,
          fixed: "left",
          sorter: 'default'
        },
        {
          title: "云覆盖",
          key: "cloudPercent",
          width: 60,
          sorter: 'default'
        },
        {
          title: "高度角",
          key: "satelliteElevation",
          width: 60,
          fixed: "right",
          sorter: 'default'
        },
      ],
    });
    const methods = {
      //折叠搜索结果
      toggleFoldResults() {
        state.isFoldResult = !state.isFoldResult;
      },
      //下载选中的数据
      download() {
        console.log(state.checkedImageKeys);
      },
      //选中数据触发事件
      handleCheck(rowKeys) {
        //先清空所有wms
        state.map.eachLayer(function (layer) {
          console.log(layer);
          if (layer.wmsParams) {
            layer.remove();
          }
        });
        state.checkedImageKeys = rowKeys;
        let checkedImages = state.imageRecords.filter(image => {
          return state.checkedImageKeys.indexOf(image.id) !== -1
        })
        checkedImages.forEach(image => {
          if (!image.previewUrl) return
          let url = image.previewUrl.split('?')[0] + '?'
          let layers = url.split('/')[4];//newTest4
          let layers2 = layers.split('');
          layers2.splice(7, 0, 'Layer');
          let layer = layers2.join('');//newTestLayer4
          const wmsLayer = L.tileLayer.wms(
            url,
            {
              layers: layers + ':' + layer, //需要加载的图层
              format: "image/png", //返回的数据格式
              transparent: true,
            }
          );
          wmsLayer.addTo(state.map)
        });
        console.log(state.map);
      }
    };
    onMounted(() => {
    });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="less" scoped>
.results-panel {
  max-height: calc(100vh - 180px);
  background-color: #fff;
  .n-data-table {
    height: calc(100vh - 260px);
    font-size: 13px;
  }
  /deep/ .n-pagination {
    margin: 0 auto 10px;
  }
  /deep/ .n-data-table-wrapper {
    border: none;
  }
  /deep/ .n-data-table-base-table {
    th,
    td {
      text-align: center;
      padding: 7px 0;
    }
  }
  .download {
    display: flex;
    justify-content: center;
    align-items: center;
    .n-button {
      width: 120px;
      margin-bottom: 10px;
    }
  }
}
.fold-results {
  color: #fff;
  background-color: #00bfbf9f;
  text-align: center;
  cursor: pointer;
  border-top: 1px solid #fff;
}
.results-panel-overlay {
  position: absolute;
  z-index: 998;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}
.load-overlay {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 9999;
  width: 100vw;
  height: 70vh;
  display: flex;
  justify-content: center;
  /deep/ .n-spin {
    --size: 60px !important;
  }
}
/deep/ .metadataTabel {
  margin: -5px auto;
  width: 300px;
  font-size: 12px;
  border: 1px solid #eee;
  .n-data-table-thead {
    display: none; //隐藏表头
  }
  td {
    text-align: center;
    padding: 1px 5px !important;
    background-color: rgb(228, 228, 228);
  }
}
</style>
