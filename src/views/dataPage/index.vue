<template>
  <div>
    <data-header />
    <div :class="isLargeDisplay ? 'data-content-pc' : 'data-content-mobile'">
      <!-- 免费遥感数据 -->
      <div class="data-content-free">
        <div class="free-data">
          <!-- 左侧 -->
          <free-data-left />
          <!-- 右侧 -->
          <div class="free-data-right">
            <div class="free-data-right-box">
              <template v-for="item in 6" :key="item">
                <free-data-item />
              </template>
            </div>
          </div>
        </div>
      </div>
      <!-- 商业遥感数据 -->
      <div class="data-content-business">
        <span class="data-content-business-title">商业遥感数据</span>
        <div class="flex">
          <!-- 左侧 -->
          <div class="data-content-business-left flex-1">
            <span class="data-content-business-content-title center block f-20px">自有星座数据</span>
            <span
              class="data-content-business-content-info center block"
            >自主运管卫星星座，提供多种分辨率遥感影像，满足多样化定制自由拍摄需求</span>
            <div>
              <business-data-item />
              <business-data-item />
            </div>
          </div>
          <!-- 右侧 -->
          <div class="data-content-business-right block flex-1">
            <span class="data-content-business-content-title">商业合作数据</span>
            <span
              class="data-content-business-content-info center block"
            >与国内外卫星遥感数据中心和厂商展开深度合作，提供多源数据的定制与线上分发</span>
            <div>
              <business-data-item />
              <business-data-item />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { toRefs, reactive } from "vue";
import FreeDataItem from "./components/FreeDataItem.vue";
import BusinessDataItem from "./components/BusinessDataItem.vue";
import DataHeader from "./components/DataHeader.vue";
import FreeDataLeft from "./components/FreeDataLeft.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'

export default {
  components: {
    FreeDataItem, BusinessDataItem, DataHeader, DataHeader, FreeDataLeft
  },
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();

    return {
      isLargeDisplay
    }
  }
}
</script>

<style scoped lang="scss">
//pc
.data-content-pc {
  .data-content-free {
    width: 80%;
    // min-width: 600px;
    min-width: 1200px;
    margin: 0 auto;
    background-color: #f2f2f2;
    margin-bottom: 50px;
    .free-data {
      display: flex;
      justify-items: center;
      &-right {
        flex: 3;
        &-box {
          width: 100%;
          margin: 100px 0;
          display: grid;
          grid-template-columns: repeat(3, auto); //同上
          row-gap: 70px;
          column-gap: 70px;
        }
      }
    }
  }
  .data-content-business {
    width: 80%;
    min-width: 600px;
    margin: 0 auto;
    margin-bottom: 50px;
    &-title {
      display: block;
      font-size: 32px;
      color: #333;
      font-weight: bold;
      margin: 0 0 60px 80px;
    }
    &-left {
      border-right: 1px solid #333;
    }
    &-content-title {
      text-align: center;
      display: block;
      font-size: 32px;
    }
    &-right {
      margin-left: 100px;
    }
    &-content-info {
      margin: 10px 0;
    }
  }
}
//mobile
.data-content-mobile {
  .data-content-free {
    background-color: #f2f2f2;
    margin-bottom: 20px;
    .free-data {
      display: flex;
      justify-items: center;
      flex-direction: column;
      &-right {
        &-box {
          margin: 10px 6px;
          padding: 0 4px;
          width: calc(100% - 20px);
          display: grid;
          grid-template-columns: repeat(3, auto); //同上
          row-gap: 4px;
          column-gap: 4px;
        }
      }
    }
  }
  .data-content-business {
    margin: 0 auto;
    margin-bottom: 10px;
    &-title {
      display: block;
      font-size: 20px;
      color: #333;
      font-weight: bold;
      text-align: center;
      margin-bottom: 20px;
    }
    &-left {
      border-right: 1px solid #666;
    }
    &-content-title {
      text-align: center;
      display: block;
      font-size: 16px;
    }
    &-content-info {
      font-size: 12px;
      margin: 2px 4px;
      color: #666;
    }
  }
}

//mobile
</style>
