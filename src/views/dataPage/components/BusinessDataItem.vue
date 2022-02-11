<template>
  <div class="commercial-content">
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

<script lang="ts">
import { reactive, onMounted, toRefs } from "vue";
import { NButton } from 'naive-ui'


export default {
  components: { NButton },
  name: "BusinessDataItem",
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
.commercial-content {
  display: flex;
  padding-right: 40px;
  margin: 20px 0 50px 0;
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
</style>
