<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NImage } from "naive-ui";
export default {
  name: "ProjectItem",
  setup() {},
  components: {
    NImage,
  },
};
</script>
<template>
  <div class="project-item-main">
    <div class="project-item-main-title-img">
      <n-image
        width="100"
        src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg"
      />
    </div>
    <div class="project-item-main-content">
      <div class="between">
        <span class="f-18px">任务标题</span>
        <span class="project-item-main-content-status block c-white"
          >任务状态</span
        >
      </div>
      <div class="project-item-main-content-text">
        <span>任务描述: more name is name</span>
      </div>
    </div>
    <div class="project-item-main-bottom">
      <div class="between">
        <span>任务类型</span>
        <span>交费时间</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.project-item-main {
  border: 1px solid #f2f2f2;
  &-title-img {
    width: 100%;
    height: 240px;
  }
  &-content {
    width: 80%;
    margin: 0 auto;
    &-status {
      padding: 2px 5px;
      background-color: #f26a6f;
      border-radius: 10px;
    }
    &-text {
      margin: 15px 0;
      color: #a3a3a3;
    }
  }
  &-bottom {
    background-color: #f2f2f2;
    .between {
      width: 80%;
      margin: 0 auto;
      line-height: 60px;
    }
  }
}
</style>
