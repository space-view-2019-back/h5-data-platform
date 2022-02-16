<template>
  <div :class="isLargeDisplay ? 'case-pc' : 'case-mobile'">
    <h3 class="title">应用案例</h3>
    <div class="index-item-info">
      <div class="item-info">
        <img src="@/assets/img/case1.png" alt />
      </div>
      <div class="item-info">
        <img src="@/assets/img/case1.png" alt />
      </div>
      <div class="item-info">
        <img src="@/assets/img/case1.png" alt />
      </div>
      <div class="item-info">
        <img src="@/assets/img/case1.png" alt />
      </div>
    </div>
    <div class="index-item-info-btn">
      <n-button>查看更多</n-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NButton } from "naive-ui";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay';

const { isLargeDisplay } = useIsLargeDisplay();

</script>

<style lang="scss" scoped>
//pc
.case-pc {
  .title {
    margin: 50px 0;
    font-size: 32px;
    text-align: center;
  }
  .index-item-info {
    display: flex;
    justify-content: center;
    align-items: center;
    .item-info {
      margin: 0 40px;
      width: 190px;
      img {
        width: 100%;
      }
    }
  }
  .index-item-info-btn {
    margin: 30px 0;
    text-align: center;
  }
}
//mobile
.case-mobile {
  .title {
    margin: 10px 0;
    font-size: 18px;
    text-align: center;
  }
  .index-item-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 6px;
    .item-info {
      width: calc(25% - 4px);
      img {
        width: 100%;
      }
    }
  }
  .index-item-info-btn {
    margin: 5px 0;
    text-align: center;
  }
}
</style>