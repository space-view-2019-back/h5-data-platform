<template>
  <div :class="isLargeDisplay ? 'data-header-pc' : 'data-header-mobile'">
    <h3 class="data-header-title">遥感影像数据</h3>
    <div class="data-header-content">国内外最新免费存档数据、商业遥感卫星数据、自营星座定制拍摄遥感数据，满足多样需求</div>
    <div class="data-header-btn">
      <n-button type="info" @click="searchFun">数据检索</n-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { } from "vue";
import { NButton } from "naive-ui";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'
import router from '@/router'


const { isLargeDisplay } = useIsLargeDisplay();
const searchFun = () => {
  router.push({ path: '/search' })
}
</script>

<style lang="scss" scoped>
//pc
.data-header-pc {
  height: 320px;
  width: 100%;
  background-color: #24bfbe;
  color: #ffffff;
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 20px;
  .data-header-title {
    line-height: 54px;
    font-size: 32px;
  }
  .data-header-content {
    line-height: 48px;
  }
  .data-header-btn {
    button {
      font-size: 100%;
      padding: 10px 18px;
    }
  }
}
//mobile
.data-header-mobile {
  margin-top: 48px;
  height: 140px;
  background-color: #24bfbe;
  color: #ffffff;
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 10px 20px;
  .data-header-title {
    font-size: 18px;
    margin: 10px 0;
  }
  .data-header-btn {
    button {
      margin-top: 10px;
    }
  }
}
</style>
