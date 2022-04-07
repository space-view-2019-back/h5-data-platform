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
          :loading="tableLoading"
          :data="imageRecords"
          striped
          flex-height
        ></n-data-table>
      </div>
      <div class="table-pagination">
        <n-pagination
          v-model:page="pagination.page"
          :item-count="pagination.itemCount"
          show-size-picker
          :page-size="pagination.pageSize"
          :page-sizes="pagination.pageSizes"
          :page-slot="5"
          :on-update:page="changeCurrentPage"
          :on-update:page-size="changePageSize"
        />
      </div>
      <div class="selected-info">
        <span>共 {{ pagination.itemCount }} 条记录，</span>
        <span>已选择 {{ checkedImageKeys.length }} 条</span>
      </div>
      <!-- <div class="download">
        <n-button round color="#00BFBF" @click="download">下载</n-button>
      </div>-->
    </n-collapse-transition>
    <!-- 折叠结果开关 -->
    <div class="fold-results" v-if="isShowResult" @click="toggleFoldResults">
      <div v-if="isFoldResult" class="common-flex">
        <n-icon size="22">
          <FoldUp />
        </n-icon>
        <span class="m-l-10px">折叠结果</span>
      </div>
      <div v-else class="common-flex">
        <n-icon size="22">
          <FoldDown />
        </n-icon>
        <span class="m-l-10px">展开结果</span>
      </div>
    </div>
    <!-- 蒙板 -->
    <div class="results-panel-overlay" v-show="isDrawPanel || isFilterPanel"></div>
  </div>
</template>

<script>
import { reactive, toRefs, computed, h, watch, toRaw, onMounted, onBeforeUnmount } from "vue";
import { useStore } from "vuex";
import router from "@/router";
import { NDataTable, NButton, NIcon, NCollapseTransition, NSpin, NModal, NImage, NPagination } from "naive-ui";
import mapUtils from "@/utils/mapUtils";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';
import { getloadImgUrl } from '@/api/search'
import globalVariable from "@/utils/globalVariable";
import { Eye, Download, FoldUp, FoldDown } from '@vicons/tabler'
import { formatImageRecords } from '@/utils/formatData'
import http from '@/utils/http'
import bus from "@/utils/bus";
import { getToken } from "@/utils/auth";
import { downloadFileByBlob } from "@/utils/fileDownload";
import errorImg from "@/assets/img/fallbackImg.png"
import qs from "qs";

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
    NImage,
    NIcon,
    NPagination,
    FoldUp,
    FoldDown
  },
  setup() {
    const store = useStore();
    const { isLargeDisplay } = useIsLargeDisplay();
    const map = computed(() => store.state.mapOptions.map);
    const isShowResult = computed(() => store.state.mapOptions.isShowResult);//是否显示影像搜索结果面板
    const isDrawPanel = computed(() => store.state.mapOptions.isDrawPanel);//是否激活选择区域面板
    const isFilterPanel = computed(() => store.state.mapOptions.isFilterPanel);//是否激活过滤条件面板
    const imageRecords = computed(() => store.state.mapOptions.imageRecords);
    const imageRecordsByFilter = computed(() => store.state.mapOptions.imageRecordsByFilter);
    const checkedImageKeys = computed(() => store.state.mapOptions.checkedImageKeys);
    const page = computed(() => store.state.mapOptions.currentPage);
    const pageSize = computed(() => store.state.mapOptions.pageSize)
    const itemCount = computed(() => store.state.mapOptions.imageTotal);
    const geometryQueryParms = computed(() => store.getters["mapOptions/geometryQueryParms"]);//影像几何查询参数
    const layerObjs = computed(() => store.state.mapOptions.layerObjs);//添加到leaflet中的影像瓦片图层对象{}
    const jsonLayerObjs = computed(() => store.state.mapOptions.jsonLayerObjs);//添加到leaflet中的image图层轮廓对象{}
    const columns = [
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
      {
        title: "点击预览",
        key: "preview",
        width: 60,
        fixed: "left",
        render(row) {
          return h(
            NImage,
            {
              width: '40',
              alt: " ",
              title: row.satelliteCnName || '',
              src: row.imagePath || errorImg,
              fallbackSrc: errorImg
            }
          )
        }
      },
      {
        title: "成像日期",
        key: "imageDate",
        width: 70,
        fixed: "left",
        // sorter: 'default',
        render(row) {
          return h(
            'div',
            {
              width: '30',
            },
            {
              default: () => row.imageDate ? row.imageDate.split(' ')[0] : '-'
            }
          )
        }
      },
      {
        title: "云覆盖",
        key: "cloudPercent",
        width: 60,
        render(row) {
          return h(
            'div',
            {
              width: '30',
            },
            {
              default: () => row.cloudPercent ? row.cloudPercent + '%' : '-'
            }
          )
        }
      },
      {
        title: "下载 ",
        key: "download",
        width: 60,
        fixed: "right",
        render(row) {
          return [
            h(
              'div',
              {
                // href: row.downloadUrl,
                className: 'download-icon',
              },
              [
                h(
                  Download,
                  {
                    onClick: () => methods.downloadCurrent(row),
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
    ]
    const state = reactive({
      map,//leaflet地图实例
      imageRecords,////查询影像结果数据
      imageRecordsByFilter,//过滤后的影像查询结果[]
      isFoldResult: true,//是否折叠搜索结果
      checkedImageKeys,//手动选中的key值,初始值为全不选[]
      layerObjs,//添加到leaflet中的wms图层对象
      imageKeysChanged: [],//选出改变状态的wms图层的key值,用于图层控制
      tableRef: null,
      currentLayer: null,//当前鼠标经过的图层
      tableLoading: false,//表格加载动画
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
      columns,//数据列
    });
    //分页信息
    const paginationReactive = reactive({
      page,//当前页
      pageSize,//分页大小
      itemCount,//数据项总数
      pageSizes: [{//自定义PageSizes选项
        label: '10',
        value: 10
      },
      {
        label: '20',
        value: 20
      },
      {
        label: '30',
        value: 30
      }],
    })
    const methods = {
      //当前页码改变事件
      changeCurrentPage(page) {
        if (!state.tableLoading) {
          state.tableLoading = true
          store.commit('mapOptions/updatePage', page);
          methods.query();
        }
      },
      //分页大小改变事件
      changePageSize(pageSize) {
        if (!state.tableLoading) {
          state.tableLoading = true
          store.commit('mapOptions/updatePagesize', pageSize);
          let isChangePage = paginationReactive.itemCount < (paginationReactive.page - 1) * pageSize
          if (isChangePage) {
            //页码改变,调到最后一页
            let lastPage = Math.ceil(paginationReactive.itemCount / pageSize);
            store.commit('mapOptions/updatePage', lastPage);
          }
          methods.query();
        }
      },
      //折叠搜索结果
      toggleFoldResults() {
        state.isFoldResult = !state.isFoldResult;
      },
      //下单当前数据
      async downloadCurrent(row) {
        const tokenStr = getToken();
        if (!tokenStr) {
          window.$message.warning('请登录后下载')
          router.push({ path: "/login" });
          return
        }
        if (row?.canDownload) {
          let res = await getloadImgUrl({ id: row.id })
          if (res?.success) {
            const objectUrl = `${globalVariable.baseUrl.dataPlatform}/search/datasets/downloadZip?${qs.stringify({ token: res.info })}`;
            downloadFileByBlob(objectUrl)
          } else {
            window.$message.warning(res?.msg)
          }
        } else {
          window.$message.warning('数据暂不支持下载')
        }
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
              // downloadImg(imgUrl)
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
              if (!layer) return;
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
      },
      //执行查询
      async query() {
        console.log(geometryQueryParms.value);
        const url = globalVariable.baseUrl.dataPlatform + '/search/datasets/search';
        try {
          mapUtils.removeDrawLayer(state.map, jsonLayerObjs.value)//删除轮廓信息
          mapUtils.removeDrawLayer(state.map, state.layerObjs)//删除加载的瓦片图层
          store.commit('mapOptions/initPageQuery');//初始化查询，清空vuex中保存的相关数据
          const images = await http.post(url, geometryQueryParms.value)
          // console.log(images);
          let formatImages = formatImageRecords(images.info.records);//格式化数据
          // console.log(formatImageRecords);
          let jsonLayerObjsNew = mapUtils.addGeoJSON(formatImages, toRaw(state.map))//加载影像外边框
          store.commit('mapOptions/addImageRecords', formatImages);//更新影像存储结果，刷新表格
          store.commit('mapOptions/addJsonLayerObjs', jsonLayerObjsNew);//存储影像外边框数据，并显示外边框
          state.tableLoading = false
        } catch (error) {
          window.$message.error('数据获取失败，请重试！')
          state.tableLoading = false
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
    onMounted(() => {
      bus.$on("closeTableLoading", () => state.tableLoading = false);
      bus.$on("openTableLoading", () => state.tableLoading = true);
    });
    onBeforeUnmount(() => {
      bus.$off("closeTableLoading");
      bus.$off("openTableLoading");
    });
    return {
      isLargeDisplay,
      isDrawPanel,
      isFilterPanel,
      isShowResult,
      pagination: paginationReactive,
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
//pc
.container-pc {
  .results-panel {
    max-height: calc(80vh - 100px);
    background-color: #fff;
    .n-data-table {
      height: calc(80vh - 200px);
      font-size: 13px;
    }
    .table-pagination {
      display: flex;
      align-items: center;
      flex-direction: column;
      padding: 5px 0;
      :deep(.n-pagination-item) {
        height: 26px;
      }
      :deep(.n-base-selection-input) {
        padding-left: 14px;
      }
      :deep(.n-base-selection) {
        height: 26px;
        min-height: 26px;
      }
      :deep(.n-base-selection-input__content) {
        line-height: 26px;
      }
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
        padding: 4px 0 0 0;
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
      min-width: 80px;
      min-height: 79px;
      background-color: rgb(228, 228, 228) !important;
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
//加载动画
.n-modal {
  --box-shadow: none;
  :deep(.n-spin) {
    font-size: 56px;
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
      background-color: rgb(228, 228, 288) !important;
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
