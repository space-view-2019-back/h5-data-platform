<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { } from "naive-ui";
export default {
  name: "ProjectListItem",
};
</script>
<template>
  <div class="project-item-main">
    <div class="project-item-main-title-img">
      <img src="@/assets/img/project1.png" alt />
    </div>
    <div class="project-item-main-content">
      <div class="between">
        <span class="f-18px">任务标题</span>
        <span class="project-item-main-content-status block c-white">任务状态</span>
      </div>
      <div class="project-item-main-content-text">
        <span>任务描述: more name is namemore name is namemore name is namemore name is namemore name is name</span>
      </div>
    </div>
    <div class="project-item-main-bottom">
      <span>任务类型</span>
      <span>交费时间</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.project-item-main {
  position: relative;
  border: 1px solid #f2f2f2;
  max-width: 298px;
  height: 360px;
  &-title-img {
    img {
      width: 100%;
    }
  }
  &-content {
    width: 80%;
    margin: 20px auto;
    &-status {
      padding: 2px 5px;
      background-color: #f26a6f;
      border-radius: 10px;
    }
    &-text {
      margin: 15px 0;
      color: #a3a3a3;
      max-height: 50px;
      overflow: hidden;
    }
  }
  &-bottom {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: space-around;
    bottom: 0;
    width: 100%;
    background-color: #f2f2f2;
    height: 50px;
  }
}
</style>
