<template>
  <div class="project-header flex align">
    <h3 class="project-header-title">项目需求对接</h3>
    <div class="project-header-content f-20px">项目轻松发布，专业人员快速对接</div>
    <div class="project-header-btn f-20px">
      <n-button type="info">查看</n-button>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NButton } from "naive-ui";


export default {
  name: "ProjectHeader",
  components: { NButton },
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

<style scoped lang="scss">
.project-header {
  height: 320px;
  width: 100%;
  background-color: #24bfbe;
  color: #ffffff;
  flex-direction: column;
  padding: 20px;
  &-content {
    line-height: 62px;
  }
  &-title {
    line-height: 54px;
    font-size: 48px;
  }
  &-btn {
    button {
      width: 140px;
      height: 40px;
      font-size: 100%;
      padding: 10px 18px;
    }
  }
}
</style>
