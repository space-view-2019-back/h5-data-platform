<template>
  <div class="results-panel" v-if="isShowResult" v-show="isFoldResult">
    <div class="table">
      <n-data-table
        ref="table"
        :columns="columns"
        :data="data"
        :pagination="pagination"
        striped
        flex-height
      />
    </div>
    <div class="download">
      <n-button round color="#00BFBF">
        下载
      </n-button>
    </div>
  </div>
  <div class="fold-results" v-if="isShowResult" @click="toggleFoldResults">
    {{isFoldResult?'↑↑↑ 折叠结果':'↓↓↓ 展开结果'}}
  </div>
  <div class="results-panel-overlay" v-show="isDrawPanel || isFilterPanel">
  </div>
</template>

<script>
import { reactive, onMounted, toRefs, computed } from "vue";
import { useStore } from "vuex";
import { NDataTable, NButton } from "naive-ui";
export default {
  name: "ResultsPanel",
  components: {
    NDataTable,
    NButton
  },
  setup(props) {
    const store = useStore();
    const isShowResult = computed(() => store.state.mapOptions.isShowResult);
    const isDrawPanel = computed(() => store.state.mapOptions.isDrawPanel);
    const isFilterPanel = computed(() => store.state.mapOptions.isFilterPanel);
    const state = reactive({
      isShowResult,//是否显示影像搜索结果面板
      isDrawPanel,//是否激活选择区域面板
      isFilterPanel,//是否激活过滤条件面板
      isFoldResult:true,//是否折叠搜索结果
      columns:[
        {
          type: "selection",
          fixed: "left",
        },
        {
          type: 'expand',
          // expandable: (rowData) => rowData.name !== 'Jim Green',
          renderExpand: (rowData) => {
            return `${rowData.dataset}的详细信息`
          }
        },
        {
          title: "数据集",
          key: "dataset",
          width: 60,
          fixed: "left",
          sorter: 'default'
        },
        {
          title: "日期",
          key: "date",
          width: 90,
          fixed: "left",
          sorter: 'default'
        },
        {
          title: "云覆盖",
          key: "cloudCover",
          width: 60,
          sorter: 'default'
        },
        {
          title: "高度角",
          key: "sunElevation",
          width: 60,
          fixed: "right",
          sorter: 'default'
        },
      ],
    });
    const methods = {
      toggleFoldResults(){
        state.isFoldResult = ! state.isFoldResult;
      }
    };
    onMounted(() => {
    });
    return {
      ...toRefs(state),
      ...methods,
      data: Array.apply(null, { length: 100 }).map((_, index) => ({
        key: index,
        dataset: `RS${index}`,
        date: '2021/12/12',
        cloudCover:`${(index)+2.5}%`,
        sunElevation: `${(index*5)+2.5}°`,
      })),
      pagination: { pageSize: 20, pageSlot: 6 },
    };
  },
};
</script>

<style lang="less" scoped>
.results-panel {
  max-height: calc(100vh - 180px);
  background-color: #FFF;
  .n-data-table {
    height:calc(100vh - 260px);
    font-size: 13px !important;
  }
  /deep/ .n-pagination {
    margin:0 auto 10px;
  }
  /deep/ .n-data-table-wrapper {
    border: none
  }
  /deep/ .n-data-table-base-table {
    th, td {
      padding: 8px 2px;
    }
  }
  .download{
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
  color: #FFF;
  background-color: #00bfbf9f;
  text-align: center;
  cursor: pointer;
  border-top: 1px solid #FFF;
}
.results-panel-overlay{
  position: absolute;
  z-index: 998;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}
</style>
