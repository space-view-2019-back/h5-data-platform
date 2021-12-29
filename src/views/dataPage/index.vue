<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NButton } from "naive-ui";
import { useRouter } from "vue-router";
const router = useRouter();
const searchFun = () => {
  router.push({
    name: "Search",
    path: "/search",
  });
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
    .data-header-content {
      line-height: 48px;
    }
    .data-header-title {
      line-height: 54px;
      font-size: 32px;
    }
    .data-header-btn {
      button {
        font-size: 100%;
        padding: 10px 18px;
      }
    }
  }
}
</style>
