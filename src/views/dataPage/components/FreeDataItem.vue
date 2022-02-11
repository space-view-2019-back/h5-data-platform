<template>
  <div>
    <div class="free-item">
      <div class="free-item-img">
        <img src="@/assets/img/image.png" alt />
      </div>
      <div class="free-item-title">Landsat-8 OLI</div>
      <div class="free-item-detail">卫星描述</div>
      <div class="free-item-info">
        <span>最近更新时间</span>
        <span>累计下载次数</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { reactive, onMounted, toRefs } from "vue";
import { } from 'naive-ui'


export default {
  components: {},
  name: "FreeDataItem",
  setup() {
    const state = reactive({});
    const methods = {};
    onMounted(() => { });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style lang="scss" scoped>
.free-item {
  position: relative;
  max-width: 263px;
  height: 283px;
  display: flex;
  flex-direction: column;
  border: 1px solid #999;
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
      color: #0000003f;
      font-size: 12px;
    }
  }
}
</style>
