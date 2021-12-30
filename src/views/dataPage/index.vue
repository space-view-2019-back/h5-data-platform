<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NButton, NCheckbox, NCheckboxGroup } from "naive-ui";
import { useRouter } from "vue-router";
import CheckGroup from "@/components/checkGroup.vue";
import { SensingDataItem, Commercial } from "./Components";
const router = useRouter();
const searchFun = () => {
  router.push({
    name: "Search",
    path: "/search",
  });
};
const screensItem = reactive({
  list: [
    { value: "Beijing", label: "北京" },
    { value: "Shanghai", label: "上海" },
    { value: "Guangzhou", label: "广州" },
    { value: "Shenzen", label: "深圳" },
  ],
});
// 获取多选框值
const getValue = (value: (string | number)[]) => {
  console.log(value);
};
</script>
<template>
  <div class="data-container">
    <div class="data-header flex align">
      <h3 class="data-header-title">遥感影像数据</h3>
      <div class="data-header-content">
        国内外最新免费存档数据、商业遥感卫星数据、自营星座定制拍摄遥感数据，满足多样需求
      </div>
      <div class="data-header-btn f-20px">
        <n-button type="info" @click="searchFun">数据检索</n-button>
      </div>
    </div>
    <div class="data-content">
      <div class="data-content-main">
        <span class="block data-content-main-title f-24px">免费遥感数据</span>
        <div class="flex">
          <div class="data-content-main-list data-content-main-left">
            <div class="data-content-main-list-header">
              <span class="data-content-main-list-header-num f-18px"
                >233.33</span
              >
              <sup class="data-content-main-list-header-tb f-14px">TB</sup>
            </div>
            <div class="data-content-main-list-tip">
              存档数据总量，持续更新中
            </div>
            <div class="data-content-main-list-screen">
              <div class="data-content-main-list-screen-item">
                <check-group
                  :screens-item="screensItem.list"
                  @getValue="getValue"
                ></check-group>
              </div>
              <div class="data-content-main-list-screen-btn">
                <n-button>快速检索</n-button>
              </div>
            </div>
          </div>
          <div class="data-content-main-list data-content-main-right">
            <div class="data-content-main-right-box">
              <template v-for="item in 6" :key="item">
                <sensing-data-item
                  class="data-content-main-list-item"
                ></sensing-data-item>
              </template>
            </div>
          </div>
        </div>
      </div>
      <div class="data-content-main">
        <span class="block data-content-main-title f-24px">商业遥感数据</span>
        <div class="flex">
          <div class="data-content-main-trade-left flex-1">
            <span class="data-content-main-title center block f-20px">
              自有星座数据
            </span>
            <span class="data-content-main-info center block">
              自主运管卫星星座，提供多种分辨率遥感影像，满足多样化定制自由拍摄需求
            </span>
            <div>
              <commercial></commercial>
              <commercial></commercial>
            </div>
          </div>
          <div class="data-content-main-trade-right block flex-1">
            <span class="data-content-main-title center block f-20px">
              商业合作数据
            </span>
            <span class="data-content-main-info center block">
              与国内外卫星遥感数据中心和厂商展开深度合作，提供多源数据的定制与线上分发
            </span>
            <div>
              <commercial></commercial>
              <commercial></commercial>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.data-container {
  .data-header {
    height: 320px;
    width: 100%;
    background-color: #24bfbe;
    color: #ffffff;
    flex-direction: column;
    padding: 20px;
    &-content {
      line-height: 48px;
    }
    &-title {
      line-height: 54px;
      font-size: 32px;
    }
    &-btn {
      button {
        font-size: 100%;
        padding: 10px 18px;
      }
    }
  }
  .data-content {
    &-main {
      width: 80%;
      margin: 0 auto;
      margin-bottom: 50px;
      &-right {
        flex: 3;
        &-box {
          width: 90%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, auto); //同上
          row-gap: 80px;
          column-gap: 96px;
        }
      }
      &-title {
        // font-size: 32px;
        line-height: 48px;
      }
      &-left {
        min-width: 250px;
        overflow: hidden;
        margin-right: 10px;
      }
      &-list {
        line-height: 32px;
        &-header-num {
          color: #333;
        }
        &-header-tb {
          color: #555;
        }
        &-item {
          display: flex;
          align-items: center;
          // justify-content: center;
          border: 1px solid #999;
          padding: 10px;
        }
      }
    }
  }
}
</style>
