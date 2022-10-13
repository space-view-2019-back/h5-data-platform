<template>
  <div class="echarts-box" v-show="isShowEchartBox">
    <div class="echarts-box-head">
      <span>航速分析</span>
      <n-icon @click="closeSpeedCurve"><CloseOutline /></n-icon>
    </div>
    <div class="echart-title">
      <span>平均速度:</span>
      <span class="echart-title-detail">{{ averageVelocity }}节</span>
      <span>；航行时间:</span>
      <span class="echart-title-detail">{{ sailingTime }}</span>
      <span class="echart-title-desc">点击航速点可定位轨迹点</span>
    </div>
    <div id="myEcharts" :key="key"></div>
  </div>
</template>

<script lang="ts" setup>
import { NIcon } from "naive-ui";
import { CloseOutline } from "@vicons/ionicons5";
import { ref, onMounted, onUnmounted, computed, onUpdated, nextTick } from "vue";
import * as echarts from "echarts";
import { timestampdiffConversion } from "@/utils/timeUtils";
import { useStore } from "vuex";
import { ECharts } from "echarts";
import { sleep } from "@/utils/asyncUtils";

const props = defineProps({
  // 多选框选项
  speedData: {
    type: Array as () => Array<number[]>,
    default: [],
  },
});
const store = useStore();
const map = computed(() => store.state.mapOptions.map);
const echart = echarts;
// 平均速度
const averageVelocity = ref<string>("0");
// 航行时间
const sailingTime = ref<string>("0");
const isShowEchartBox = ref<boolean>(true);
const key = ref<number>(Date.now());
let chart: ECharts;
onMounted(() => {
  nextTick(() => {
    initChart();
  });
});

onUnmounted(() => {
  echart.dispose;
});

// 计算平均航速
const getAverageVelocity = (speedData: Array<number[]>): string => {
  let sum = 0;
  let count = 0;
  for (var i = 0; i < speedData.length; ++i) {
    sum += speedData[i][1];
    ++count;
  }
  let averageVelocityNum = sum / count;
  return averageVelocityNum ? averageVelocityNum.toFixed(1) : "0";
};

//计算航行时间
const getSailingTime = (speedData: Array<number[]>): string => {
  if (speedData.length > 1) {
    let startDateTime = speedData[0][0];
    let endDateTime = speedData[speedData.length - 1][0];
    let timestampDiff = endDateTime - startDateTime;
    return timestampdiffConversion(timestampDiff);
  } else {
    return "未知";
  }
};

// 隐藏速度图
const closeSpeedCurve = () => {
  isShowEchartBox.value = false;
};
// 基础配置Echarts
async function initChart() {
  key.value = Date.now();
  isShowEchartBox.value = true;
  await sleep(60);
  let html = document.getElementById("myEcharts");
  chart = echart.init(html as HTMLElement);
  averageVelocity.value = getAverageVelocity(props.speedData);
  sailingTime.value = getSailingTime(props.speedData);
  chart.on("click", function (params: any) {
    let lat = params.data[2];
    let lng = params.data[3];
    map.value.flyTo({ lng, lat }, 13, { duration: 0.5 });
  });
  window.addEventListener("resize", () => {
    if (chart) {
      chart.resize();
    }
  });
  // 把配置和数据放这里
  chart.setOption({
    xAxis: {
      type: "time",
      boundaryGap: false,
      axisLabel: {
        color: "#333333",
        fontSize: 11,
      },
      axisLine: {
        lineStyle: {
          color: "#333333",
        },
      },
    },
    yAxis: {
      name: "航速(节)",
      type: "value",
      boundaryGap: [0, "100%"],
      nameTextStyle: {
        color: "#333333",
      },
      axisLabel: {
        color: "#333333",
        fontSize: 11,
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: ["#aaa"],
          type: "solid",
        },
      },
    },
    dataZoom: [
      {
        type: "inside",
        start: 0,
        end: 100,
      },
      {
        start: 0,
        end: 100,
      },
    ],
    series: [
      {
        data: props.speedData,
        name: "航速(节)",
        type: "line",
        smooth: true,
        lineStyle: {
          color: "#00bfbf",
          width: 2,
        },
        itemStyle: {
          color: "#d48e00",
        },
      },
    ],
    tooltip: {
      trigger: "axis",
    },
    grid: {
      top: "20%",
      left: "8%",
      right: "5%",
      borderColor: "#666",
    },
    backgroundColor: "#ffffff", //背景色
  });
}
</script>

<style lang="scss" scoped>
.echarts-box {
  position: relative;
  width: 540px;
  min-width: 520px;
  #myEcharts {
    height: 220px;
    width: 100%;
  }
  &-head {
    width: calc(540px - 12px);
    min-width: 520px;
    height: 38px;
    display: flex;
    justify-content: space-between;
    padding: 0 6px;
    align-items: center;
    background-color: #00bfbf;
    color: #fff;
    .n-icon {
      font-size: 26px;
      cursor: pointer;
    }
  }
  .echart-title {
    position: absolute;
    width: 100%;
    top: 48px;
    text-align: right;
    transform: translateX(-22px);
    z-index: 1;
    font-size: 12px;
    &-detail {
      color: #d48e00;
      margin-left: 2px;
    }
    &-desc {
      color: #d48e00;
      margin-left: 46px;
    }
  }
}
</style>
