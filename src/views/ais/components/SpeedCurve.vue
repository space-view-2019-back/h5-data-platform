<template>
  <div class="echarts-box">
    <div id="myEcharts"></div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted } from "vue";
import * as echarts from "echarts";

const props = defineProps({
  // 多选框选项
  speedData: {
    type: Array as () => Array<[number, number]>,
    default: [],
  },
});
const echart = echarts;
onMounted(() => {
  initChart();
});

onUnmounted(() => {
  echart.dispose;
});
// 基础配置Echarts
function initChart() {
  let html = document.getElementById("myEcharts");
  let chart = echart.init(html as HTMLElement, "dark");
  // 把配置和数据放这里
  chart.setOption({
    xAxis: {
      type: "time",
      boundaryGap: false,
    },
    yAxis: {
      name: "航速(节)",
      type: "value",
      boundaryGap: [0, "100%"],
    },
    dataZoom: [
      {
        type: "inside",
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
        // symbol: "none",
      },
    ],
    tooltip: {
      trigger: "axis",
    },
    toolbox: {
      feature: {
        restore: {},
        saveAsImage: {},
      },
    },
    title: {
      show: false, //false
      text: "船舶航速曲线图", //主标题文本
      textStyle: {
        color: "#ccc", //'red'，字体颜色
        fontStyle: "normal", //'italic'(倾斜) | 'oblique'(倾斜体) ，字体风格
        fontWeight: "normal", //'bold'(粗体) | 'bolder'(粗体) | 'lighter'(正常粗细) ，字体粗细
        fontFamily: "sans-serif", //'sans-serif' | 'serif' | 'monospace' | 'Arial' | 'Courier New'
        fontSize: 16, //字体大小
        lineHeight: 16, //字体行高
        align: "center", //'left' | 'right' ，文字水平对齐方式
        verticalAlign: "middle", //'top' | 'bottom' ，文字垂直对齐方式
      },
      textAlign: "center", //整体（包括 text 和 subtext）的水平对齐
      textVerticalAlign: "auto", //整体（包括 text 和 subtext）的垂直对齐
      padding: 0, //[5,10] | [ 5,6, 7, 8] ,标题内边距
      left: "51%", //'5' | '5%'，title 组件离容器左侧的距离
      right: "auto", //'title 组件离容器右侧的距离
      top: "10", //title 组件离容器上侧的距离
      bottom: "auto", //title 组件离容器下侧的距离
    },
    grid: {
      top: "20%",
      left: "5%",
      right: "5%",
      bottom: "3%",
      containLabel: true,
    },
  });
}
</script>

<style lang="scss" scoped>
#myEcharts {
  height: 200px;
  width: 30vw;
  min-width: 300px;
  max-width: 560px;
}
</style>
