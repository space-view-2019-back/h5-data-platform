<template>
  <div>
    <div :class="isLargeDisplay ? 'free-item-pc' : 'free-item-mobile'">
      <div class="free-item-img">
        <img src="@/assets/img/image.png" alt />
      </div>
      <div class="free-item-title">Landsat-8 OLI</div>
      <div class="free-item-detail">卫星描述</div>
      <div class="free-item-info">
        <span>{{ isLargeDisplay ? '最近更新时间' : '更新时间' }}</span>
        <span>{{ isLargeDisplay ? '最近更新时间' : '下载次数' }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'



export default {
  components: {},
  name: "FreeDataItem",
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    const methods = {};
    onMounted(() => { });
    return {
      isLargeDisplay,
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.free-item-pc {
  position: relative;
  max-width: 263px;
  min-width: 240px;
  height: 283px;
  display: flex;
  flex-direction: column;
  border: 1px solid #999;
  .free-item {
    &-img {
      img {
        width: 100%;
      }
      margin-bottom: 14px;
    }
    &-title {
      margin-left: 20px;
    }
    &-detail {
      color: #0000006d;
      margin: 8px 20px;
    }
    &-info {
      position: absolute;
      bottom: 20px;
      width: calc(100% - 40px);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
      span {
        // flex: 1;
        color: #0000003f;
        font-size: 12px;
      }
    }
  }
}
//mobile
.free-item-mobile {
  position: relative;
  height: 140px;
  display: flex;
  flex-direction: column;
  border: 1px solid #999;
  .free-item {
    &-img {
      img {
        width: 100%;
      }
    }
    &-title {
      font-size: 12px;
      line-height: 12px;
      text-align: center;
    }
    &-detail {
      color: #0000006d;
      font-size: 10px;
      margin: 2px 2px;
    }
    &-info {
      position: absolute;
      bottom: 2px;
      width: calc(100% - 4px);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2px;

      span {
        color: #0000003f;
        font-size: 10px;
        line-height: 10px;
      }
    }
  }
}
</style>
