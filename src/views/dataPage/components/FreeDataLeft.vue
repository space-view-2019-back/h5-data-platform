<template>
  <div :class="isLargeDisplay ? 'free-left-pc' : 'free-left-mobile'">
    <h3 class="free-left-title">免费遥感数据</h3>
    <div class="free-left-header">
      <span class="free-left-header-num">233.33</span>
      <sup class="free-left-header-tb">TB</sup>
    </div>
    <div class="free-left-tip">存档数据总量，持续更新中</div>
    <div class="free-left-screen">
      <span class="free-left-screen-tilte">数据筛选</span>
      <div class="free-left-screen-item">
        <check-group :screens-item="screensItem.list" @getValue="getValue"></check-group>
      </div>
      <div class="free-left-screen-btn">
        <n-button>快速检索</n-button>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NButton } from 'naive-ui'
import CheckGroup from "./CheckGroup.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'

export default {
  components: { NButton, CheckGroup },
  name: "FreeDataLeft",
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    const state = reactive({
      screensItem: {
        list: [
          { value: "landsat", label: "Landsat系列" },
          { value: "Sentinel", label: "Sentinel系列" },
          { value: "MODIS", label: "MODIS系列" },
        ],
      }
    });
    const methods = {
      getValue(value) {
        console.log(value);
      }
    };
    onMounted(() => { });
    return {
      isLargeDisplay,
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.free-left-pc {
  overflow: hidden;
  width: 250px;
  min-width: 200px;
  padding: 0 20px 0 80px;
  .free-left {
    &-title {
      margin: 50px 0;
      font-size: 32px;
    }
    &-header-num {
      color: #333;
      font-size: 32px;
      font-family: "Bahnschrift Light", "Bahnschrift", sans-serif;
    }
    &-header-tb {
      position: relative;
      left: 10px;
      bottom: 10px;
      color: #555;
      font-size: 14px;
    }
    &-item {
      display: flex;
      align-items: center;
      border: 1px solid #999;
      padding: 10px;
    }
    &-tip {
      font-size: 15px;
      color: #7f7f7f;
    }
    &-screen {
      margin-top: 60px;
      &-tilte {
        color: #333;
        font-size: 15px;
      }
      &-btn {
        margin-top: 80px;
        .n-button {
          width: 140px;
          height: 40px;
          border: 1px solid #000;
        }
      }
    }
  }
}

.free-left-mobile {
  display: flex;
  align-items: center;
  flex-direction: column;
  .free-left {
    &-title {
      margin: 10px 0;
      font-size: 20px;
    }
    &-header-num {
      color: #333;
      font-size: 32px;
      font-family: "Bahnschrift Light", "Bahnschrift", sans-serif;
    }
    &-header-tb {
      position: relative;
      left: 5px;
      bottom: 10px;
      color: #555;
      font-size: 14px;
    }
    &-item {
      display: flex;
      align-items: center;
      border: 1px solid #999;
      padding: 10px;
    }
    &-tip {
      font-size: 14px;
      color: #7f7f7f;
    }
    &-screen {
      margin-top: 10px;
      &-tilte {
        width: 100%;
        text-align: center;
        display: block;
        color: #333;
        font-size: 16px;
      }
      &-btn {
        margin-top: 10px;
        text-align: center;
        .n-button {
          width: 80px;
          height: 30px;
          border: 1px solid #000;
        }
      }
    }
  }
}
</style>
