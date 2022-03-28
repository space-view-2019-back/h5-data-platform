<template>
  <div class="filter-panel">
    <div class="filter-content">
      <div class="ship-mmsi">
        <h3>MMSI</h3>
        <div>
          <n-input type="text" v-model:value="mmsi" placeholder="输入船舶MMSI编号" clearable />
        </div>
      </div>
      <div class="ship-length">
        <h3>日期范围</h3>
        <div>
          <n-config-provider :locale="zhCN" :date-locale="dateZhCN">
            <n-date-picker v-model:value="dateRange" type="daterange" clearable />
          </n-config-provider>
        </div>
      </div>
    </div>
    <div class="filter-footer">
      <n-button @click="removeTrack" :disabled="!isTrack">删除</n-button>
      <n-button type="info" @click="updateQuery" :disabled="loading">查询</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onBeforeMount, onBeforeUnmount, toRefs, computed, watch, toRaw, ref, unref } from "vue";
import { getSingleShipTrack } from '@/api/ais'
import { useStore } from "vuex";
import mapUtils from "@/utils/mapUtils.js";

import {
  NIcon,
  NInput,
  NConfigProvider,
  NDatePicker,
  NTreeSelect,
  NCascader,
  NSlider,
  NInputNumber,
  NButton,
  zhCN,
  dateZhCN,
  NRadioGroup,
  NSpace,
  NRadio,
  NModal,
  NCard,
} from "naive-ui";

export default {
  name: "TrackSearch",
  components: {
    NIcon,
    NInput,
    NConfigProvider,
    NDatePicker,
    NTreeSelect,
    NCascader,
    NSlider,
    NInputNumber,
    NButton,
    NRadioGroup,
    NSpace,
    NRadio,
    NModal,
    NCard
  },
  setup(props) {
    const store = useStore()
    //船舶类型可选列表
    let dateRange = reactive([1183135260000, Date.now()])//默认日期范围，时间戳
    let mmsi = ref('')//mmsi
    let loading = ref(false)//加载状态
    let isTrack = ref(false)//轨迹显示状态
    let trackNodes = []//轨迹数据
    let trackLayer = []//轨迹图层
    let map = null;
    const methods = {
      //更新过滤查询结果
      async updateQuery() {
        console.log(mmsi.value)
        console.log(dateRange)
        if (isTrack.value) {
          methods.removeTrack()
        }
        const params = {
          mmsi: mmsi.value,
          startDate: dateRange[0],
          endDate: dateRange[1],
        }
        console.log(params);

        // const { code, data } = await getSingleShipTrack(params);
        // console.log(code, data);
        // if (code !== 200) {
        //   window.$message.error('数据更新失败,状态码：', code ? code : '未知')
        //   return
        // }
        // trackNodes = data
        initMap()
        addTrack()
        isTrack.value = true
      },
      //删除轨迹线
      removeTrack() {
        trackLayer.forEach(layer => {
          layer.remove()
        })
        trackLayer = []
        isTrack.value = false
      }
    };
    //初始化地图配置
    function initMap() {
      map = computed(() => store.state.mapOptions.map)
    }
    //绘制轨迹线
    async function addTrack() {
      const _map = toRaw(map.value)
      console.log(_map);
      let trackNodes = [
        { lat: 25, lng: 130, time: '2022-01-01' },
        { lat: 26, lng: 134, time: '2022-01-02' },
        { lat: 28, lng: 135, time: '2022-01-03' },
        { lat: 29, lng: 136, time: '2022-01-04' },
        { lat: 31, lng: 137, time: '2022-01-05' },
      ];
      let pointsArr = []
      trackNodes.forEach(item => {
        pointsArr.push([item.lat, item.lng])
      })
      //step1,绘制基础路线
      let polylineLayer = await mapUtils.drawPolyline(_map, pointsArr, { color: '#5298ff', weight: 7 })
      trackLayer.push(polylineLayer)
      //step2,基础路线加箭头
      let polylineDecoratorLayer = await mapUtils.drawPolylineDecorator(_map, polylineLayer)
      trackLayer.push(polylineDecoratorLayer)
      //step3,画节点和其标注
      const sumNodes = trackNodes.length
      for (let i = 0; i < sumNodes; i++) {
        let markerLayer = await mapUtils.drawCustomMark(trackNodes[i].lng, trackNodes[i].lat, _map, { imgPath: 'src/assets/img/circle.png' })
        let textLayer = await mapUtils.drawTextMarker(_map, trackNodes[i].time, trackNodes[i].lat, trackNodes[i].lng)
        trackLayer.push(markerLayer, textLayer)
        if (i === 0) {
          //起点
          const startLayerOptions = { imgPath: 'src/assets/img/start.png', iconSize: [30, 30], iconAnchor: [15, 30] }
          let startMarkLayer = await mapUtils.drawCustomMark(trackNodes[i].lng, trackNodes[i].lat, _map, startLayerOptions)
          trackLayer.push(startMarkLayer)
        } else if (i === sumNodes - 1) {
          //终点
          const endLayerOptions = { imgPath: 'src/assets/img/end.png', iconSize: [30, 30], iconAnchor: [15, 30] }
          let endMarkLayer = await mapUtils.drawCustomMark(trackNodes[i].lng, trackNodes[i].lat, _map, endLayerOptions)
          trackLayer.push(endMarkLayer)
        }
      }
    }

    return {
      loading,
      isTrack,
      zhCN,
      dateZhCN,
      dateRange,
      mmsi,
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.filter-content {
  background-color: #fff;
  padding: 0px 15px;
  color: #333;
  .ship-mmsi,
  .ship-length {
    height: 70px;
    padding: 15px 10px 0 0;
    cursor: pointer;
    h3 {
      margin-bottom: 5px;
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
</style>
