<template>
  <div :class="isLargeDisplay ? 'container-pc' : 'container-mobile'">
    <!-- 影像搜索结果表格 -->
    <n-collapse-transition class="results-panel" v-if="isShowResult" :show="isFoldResult">
      <div class="table">
        <n-data-table
          ref="tableRef"
          @update:checked-row-keys="handleCheck"
          :checked-row-keys="checkedImageKeys"
          :columns="columns"
          :row-props="rowProps"
          :row-key="row => row.key"
          :data="isFilterImageRecords ? imageRecordsByFilter : imageRecords"
          :pagination="pagination"
          striped
          flex-height
        ></n-data-table>
      </div>
      <div class="selected-info">
        <span>共 {{ isFilterImageRecords ? imageRecordsByFilter.length : imageRecords.length }} 条记录，</span>
        <span>已选择 {{ checkedImageKeys.length }} 条</span>
      </div>
      <!-- <div class="download">
        <n-button round color="#00BFBF" @click="download">下载</n-button>
      </div>-->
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
    <n-modal v-model:show="isLoading" :mask-closable="false">
      <n-spin />
    </n-modal>
  </div>
</template>

<script>
import { reactive, toRefs, computed, h, watch, toRaw } from "vue";
import { useStore } from "vuex";
import { NDataTable, NButton, NCollapseTransition, NSpin, NModal, NImage } from "naive-ui";
import mapUtils from "@/utils/mapUtils";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import { getloadImgurls, downloadImg } from '@/api/search'
import { Eye, Download } from '@vicons/tabler'

export default {
  name: "ResultsPanel",
  components: {
    NDataTable,
    NButton,
    NCollapseTransition,
    NSpin,
    NModal,
    Eye,
    Download,
    NImage
  },
  setup(props) {
    const store = useStore();
    const { isLargeDisplay } = useIsLargeDisplay();
    const map = computed(() => store.state.mapOptions.map);
    const isShowResult = computed(() => store.state.mapOptions.isShowResult);
    const isDrawPanel = computed(() => store.state.mapOptions.isDrawPanel);
    const isFilterPanel = computed(() => store.state.mapOptions.isFilterPanel);
    const isLoading = computed(() => store.state.mapOptions.isLoading);
    const imageRecords = computed(() => store.state.mapOptions.imageRecords);
    const imageRecordsByFilter = computed(() => store.state.mapOptions.imageRecordsByFilter);
    const isFilterImageRecords = computed(() => store.state.mapOptions.isFilterImageRecords);
    const checkedImageKeys = computed(() => store.state.mapOptions.checkedImageKeys);
    const layerObjs = computed(() => store.state.mapOptions.layerObjs);
    const state = reactive({
      map,//leaflet地图实例
      isShowResult,//是否显示影像搜索结果面板
      isDrawPanel,//是否激活选择区域面板
      isFilterPanel,//是否激活过滤条件面板
      isLoading,//是否显示加载标志
      imageRecords,////查询影像结果数据
      imageRecordsByFilter,//过滤后的影像查询结果[]
      isFilterImageRecords,//是否过滤影像查询结果,默认false
      isFoldResult: true,//是否折叠搜索结果
      checkedImageKeys,//手动选中的key值,初始值为全不选[]
      layerObjs,//添加到leaflet中的图层对象
      imageKeysChanged: [],//选出改变状态的wms图层的key值,用于图层控制
      tableRef: null,
      currentLayer: null,//当前鼠标经过的图层
      rowProps: (row) => {
        return {
          style: 'cursor: pointer;',
          onMouseover: () => {
            methods.isActiveCurrentJson(row.geometry, true)
          },
          onMouseout: () => {
            methods.isActiveCurrentJson(row.geometry, false)
          },
        }
      },
      columns: [
        {
          type: "selection",
          fixed: "left",
        },
        {
          type: 'expand',
          fixed: "left",
          renderExpand: (row) => {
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
        // {
        //   title: "数据集",
        //   key: "satelliteEnName",
        //   width: 60,
        //   fixed: "left",
        //   sorter: 'default'
        // },
        {
          title: "点击预览",
          key: "preview",
          width: 60,
          fixed: "left",
          render(row) {
            return h(
              NImage,
              {
                width: '30',
                alt: " ",
                title: row.satelliteCnName || '',
                src: row.imagePath || "require'../../../../src/assets/img/fallbackImg.png",
              }
            )
          }
        },
        {
          title: "成像日期",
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
          title: "下载 ",
          key: "download",
          width: 60,
          fixed: "right",
          render(row) {
            return [
              h(
                'a',
                {
                  href: row.downloadUrl,
                  className: 'download-icon',
                },
                [
                  h(
                    Download,
                    {
                      // onClick: () => methods.downloadCurrent(row),
                      width: '16px',
                      height: '18px',
                      color: '#555',
                    }
                  )
                ]
              )
            ]
          }
        },
      ],
    });
    const paginationReactive = reactive({
      page: 1,//当前页
      pageSize: 10,//分页大小
      showSizePicker: true,
      pageSizes: [10, 20, 30],
      onChange: (page) => {
        methods.changeCurrentPage(page)
      },
      onUpdatePageSize: (pageSize) => {
        methods.changePageSize(pageSize)
      }
    })
    const methods = {
      //当前页码改变事件
      changeCurrentPage(page) {
        paginationReactive.page = page
        console.log(paginationReactive.page);
      },
      //分页大小改变事件
      changePageSize(pageSize) {
        paginationReactive.pageSize = pageSize
        paginationReactive.page = 1
        console.log(paginationReactive.pageSize);
      },
      //折叠搜索结果
      toggleFoldResults() {
        state.isFoldResult = !state.isFoldResult;
      },
      //下载选中的数据
      download() {
        try {
          console.log(state.checkedImageKeys);
          let selectedKeys = '';
          for (let i = 0; i < state.checkedImageKeys.length; i++) {
            if (i < state.checkedImageKeys.length - 1) {
              selectedKeys += state.checkedImageKeys[i] + ','
            } else {
              selectedKeys += state.checkedImageKeys[i];
            }
          }
          const downloadUrlsPromise = getloadImgurls({ ids: selectedKeys })
          downloadUrlsPromise.then(res => {
            console.log(res);
            res.info.forEach(imgUrl => {
              downloadImg(imgUrl)
              // window.location.href = imgUrl
            })
          }).catch(e => console.log(e))
        } catch (error) {
          window.$message.error('请求失败！')
          console.log(error);
        }
      },
      //选中数据触发事件
      handleCheck(rowKeys) {
        store.commit('mapOptions/updateCheckedImageKeys', rowKeys);
      },
      //图层控制
      layerControl(imageKeysChanged, newValue) {
        for (let i = 0; i < state.imageRecords.length; i++) {
          if (imageKeysChanged.includes(state.imageRecords[i].key)) {
            //如果是已选中状态，则删除图层，否则添加图层
            if (state.imageRecords[i].check) {
              let layerObj = state.layerObjs[state.imageRecords[i].key];
              state.imageRecords[i].check = false;//标记未添加
              layerObj ? state.map.removeLayer(layerObj) : '';
            } else if (newValue.length > 0) {
              let layer = mapUtils.addWmsLayer(state.imageRecords[i], state.map)//添加图层
              state.imageRecords[i].check = true;//并标记已添加
              store.commit('mapOptions/addLayerObjs', { key: state.imageRecords[i].key, val: layer });
            }
          };
        }
      },
      //激活当前数据行的轮廓
      isActiveCurrentJson(json, flag) {
        if (flag) {
          state.currentLayer = mapUtils.addCurrentGeoJSON(json, toRaw(state.map))
        } else {
          state.map.removeLayer(state.currentLayer);
          state.currentLayer = null;
        }
      }
    };
    //监听数据列表勾选
    watch(() => state.checkedImageKeys, (newValue, oldValue) => {
      //计算两个数组的差集，对差集进行图层显示和隐藏操作
      let imageKeysChanged = (newValue).concat(oldValue || []).filter(v => !(newValue).includes(v) || !(oldValue || []).includes(v))
      //newValue.length>0 可以避免不清空数据重新点击查询时，异常错误
      methods.layerControl(imageKeysChanged, newValue)
    }, { deep: true });
    watch(() => state.pagination, (newValue, oldValue) => {
      console.log(newValue);
    }, { deep: true });
    return {
      isLargeDisplay,
      pagination: paginationReactive,
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.container-pc {
  .results-panel {
    max-height: calc(100vh - 200px);
    background-color: #fff;
    .n-data-table {
      height: calc(100vh - 320px);
      font-size: 13px;
    }
    .selected-info {
      text-align: center;
      padding: 4px 0;
      font-size: 13px;
      color: #333;
    }
    :deep(.n-pagination) {
      margin: 0 auto;
    }
    :deep(.n-data-table-wrapper) {
      // border: none;
    }
    :deep(.n-data-table-base-table) {
      th:nth-of-type(n + 2) {
        text-align: center;
        padding: 7px 0;
        color: #444;
      }
      td {
        text-align: center;
        padding: 2px 0 0 0;
        color: #444;
        font-size: 12px;
      }
      .n-data-table-td--expand {
        width: 20px !important;
      }
      .n-data-table-th--selection {
        width: 20px !important;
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
  :deep(.metadataTabel) {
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
      background-color: rgb(228, 228, 228) !important;
    }
  }
  .n-modal {
    box-shadow: none;
    :deep(.n-spin) {
      --size: 60px !important;
    }
  }
  //h函数的下载按钮
  :deep(.download-icon) {
    display: inline-block;
    background-color: #eee;
    width: 24px;
    height: 20px;
    border-radius: 3px;
    &:hover {
      background-color: #d2d2d2;
    }
  }
}
//mobile
.container-mobile {
  .results-panel {
    max-height: calc(100vh - 400px);
    background-color: #fff;
    .n-data-table {
      height: calc(100vh - 510px);
      font-size: 13px;
    }
    .selected-info {
      text-align: center;
      margin-bottom: 5px;
      font-size: 13px;
      color: #333;
    }
    :deep(.n-pagination) {
      margin: 0 auto 10px;
    }
    :deep(.n-data-table-wrapper) {
      border: none;
    }
    :deep(.n-data-table-base-table) {
      th:nth-of-type(n + 2) {
        text-align: right;
        padding: 7px 0;
        color: #444;
      }
      td {
        text-align: center;
        padding: 5px 0;
        color: #444;
        font-size: 12px;
      }
      .n-data-table-td--expand {
        width: 20px !important;
      }
      .n-data-table-th--selection {
        width: 20px !important;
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
  :deep(.metadataTabel) {
    margin: -5px auto;
    width: 80%;
    font-size: 12px;
    border: 1px solid #eee;
    .n-data-table-thead {
      display: none; //隐藏表头
    }
    td {
      text-align: center;
      padding: 1px 5px !important;
      background-color: rgb(228, 228, 228) !important;
    }
  }
  .n-modal {
    box-shadow: none;
    :deep(.n-spin) {
      --size: 48px !important;
    }
  }
}
</style>
