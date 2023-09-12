<template>
  <div class="single-ship-container" v-show="visible">
    <div class="single-ship--head">
      <span>船只详情</span>
      <n-icon @click="visible = false"><CloseOutline /></n-icon>
    </div>
    <div class="table">
      <table border="1" cellspacing="0">
        <tr>
          <td class="title">船名</td>
          <td>{{ details?.shipName || "-" }}</td>
          <td class="title">星源</td>
          <td>{{ details?.source || "-" }}</td>
        </tr>
        <tr>
          <td class="title">呼号</td>
          <td>{{ details?.callSign || "-" }}</td>
          <td class="title">MMSI</td>
          <td>{{ details?.mmsi || "-" }}</td>
        </tr>
        <tr>
          <td class="title">IMO</td>
          <td>{{ details?.imo || "-" }}</td>
          <td class="title">类型</td>
          <td>{{ details?.shipTypeDesc || "-" }}</td>
        </tr>
        <tr>
          <td class="title">状态</td>
          <td>{{ details?.shipStatusDesc || "-" }}</td>
          <td class="title">长宽吃水</td>
          <td>
            长:{{ details?.length ? details?.length + "m； " : "-； " }} 宽:{{
              details?.width ? details?.width + "m； " : "-； "
            }}
            吃水:{{ details?.draught ? details?.draught + "m； " : "-； " }}
          </td>
        </tr>
        <tr>
          <td class="title">经度</td>
          <td>
            {{
              details.longitude > 0
                ? details?.longitude + "°E"
                : Math.abs(details?.longitude) + "°W"
            }}
          </td>
          <td class="title">纬度</td>
          <td>
            {{
              details.latitude > 0
                ? details?.latitude + "°N"
                : Math.abs(details?.latitude) + "°S"
            }}
          </td>
        </tr>
        <tr>
          <td class="title">船首向</td>
          <td>{{ details?.bowDirection }}°</td>
          <td class="title">航迹向</td>
          <td>{{ details?.trackDirection }}°</td>
        </tr>
        <tr>
          <td class="title">航速</td>
          <td>{{ details?.shipSpeed || "-" }}节</td>
          <td class="title">目的地</td>
          <td>{{ details?.destination || "-" }}</td>
        </tr>
        <tr>
          <td class="title">预到时间</td>
          <td>{{ details?.eta || "-" }}</td>
          <td class="title">更新时间</td>
          <td>{{ details?.timestamp || "-" }}</td>
        </tr>
      </table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { NIcon } from "naive-ui";
import { CloseOutline } from "@vicons/ionicons5";

const props = defineProps({
  // 多选框选项
  details: {
    type: Object,
    default: {},
  },
});
const visible = ref<boolean>(true);
</script>

<style lang="scss" scoped>
.single-ship-container {
  background-color: #fff;
  .single-ship--head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 6px;
    height: 38px;
    color: #fff;
    background-color: #00bfbf;
    .n-icon {
      font-size: 26px;
      cursor: pointer;
    }
  }
  .table {
    padding: 4px;
    height: 220px;
    overflow: auto;
    & {
      scrollbar-width: none !important;
    }

    &::-webkit-scrollbar {
      display: none;
    }
    table {
      width: 100%;
      height: 220px;
      .title,
      td {
        text-align: center;
      }
      .title {
        background-color: #dddddd;
      }
    }
  }
}
</style>
