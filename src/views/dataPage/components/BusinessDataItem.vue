<template>
  <div :class="isLargeDisplay ? 'commercial-content-pc' : 'commercial-content-mobile'">
    <div class="commercial-content-left">
      <img src="@/assets/img/gaofen1.png" alt />
    </div>
    <div class="commercial-content-right">
      <p class="commercial-text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod bibendum laoreet. Proin gravida dolor sit amet lacus
        accumsan et viverra justo commodo. Proin sodales pulvinar tempor.
        Cum sociis natoque penatibus et
      </p>
      <div class="commercial-content-btn">
        <n-button>检索/定制</n-button>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NButton } from 'naive-ui'
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'


export default {
  components: { NButton },
  name: "BusinessDataItem",
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    const state = reactive({});
    const methods = {};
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
.commercial-content-pc {
  display: flex;
  padding-right: 40px;
  margin: 20px 0 50px 0;
  .commercial-content {
    &-left {
      margin-right: 20px;
      max-width: 233px;
      height: 200px;
      // border: 1px solid #999;
      img {
        width: 100%;
      }
    }
    &-right {
      position: relative;
      margin: 10px 0 0 40px;
      color: #333;
      font-size: 13px;
      max-width: 260px;
    }
    &-btn {
      position: absolute;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      .n-button {
        max-width: 140px;
        height: 40px;
        border: 1px solid #797979;
      }
    }
  }
}
//mobile
.commercial-content-mobile {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-right: 4px;
  margin: 2px 0 4px 0;
  .commercial-content {
    &-left {
      width: 150px;
      img {
        width: 100%;
      }
    }
    &-right {
      position: relative;
      margin-left: 8px;
      color: #333;
      font-size: 8px;
      line-height: 12px;
    }
    &-btn {
      text-align: center;
      margin: 6px 0;
      .n-button {
        height: 25px;
        width: 80px;
        border: 1px solid #797979;
      }
    }
  }
}
</style>
