<template>
  <div :class="isLargeDisplay ? 'project-item-pc' : 'project-item-mobile'">
    <div class="project-item-title-img">
      <img src="@/assets/img/project1.png" alt />
    </div>
    <div class="project-item-content">
      <div class="project-item-content-title">
        <span>任务标题</span>
        <span>任务状态</span>
      </div>
      <div class="project-item-content-text">
        <span>任务描述: more name is name more name is name more name is</span>
      </div>
    </div>
    <div class="project-item-bottom">
      <span>任务类型</span>
      <span>交费时间</span>
    </div>
  </div>
</template>

<script>
import { defineComponent, ref, reactive } from "vue";
import { } from "naive-ui";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'

export default {
  name: "ProjectListItem",
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    return {
      isLargeDisplay,
    };
  },
};
</script>

<style scoped lang="scss">
//pc
.project-item-pc {
  position: relative;
  border: 1px solid #f2f2f2;
  max-width: 298px;
  min-width: 240px;
  height: 360px;
  .project-item-title-img {
    img {
      width: 100%;
    }
  }
  .project-item-content {
    width: 80%;
    margin: 20px auto;
    &-title {
      justify-content: space-between;
      display: flex;
      align-items: center;
      span:nth-of-type(1) {
        font-size: 16px;
      }
      span:nth-of-type(2) {
        font-size: 14px;
        display: block;
        color: #fff;
        padding: 2px 5px;
        background-color: #f26a6f;
        border-radius: 10px;
      }
    }
    &-text {
      margin: 15px 0;
      color: #a3a3a3;
      max-height: 50px;
      overflow: hidden;
    }
  }
  .project-item-bottom {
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
//mobile
.project-item-mobile {
  position: relative;
  border: 1px solid #f2f2f2;
  height: 150px;
  .project-item-title-img {
    img {
      width: 100%;
    }
  }
  .project-item-content {
    &-title {
      justify-content: space-between;
      display: flex;
      align-items: center;
      line-height: 16px;
      padding: 0 4px;
      span:nth-of-type(1) {
        font-size: 12px;
      }
      span:nth-of-type(2) {
        font-size: 12px;
        display: block;
        color: #fff;
        padding: 2px;
        background-color: #f26a6f;
        border-radius: 4px;
      }
    }
    &-text {
      margin: 2px;
      color: #a3a3a3;
      max-height: 25px;
      overflow: hidden;
      font-size: 10px;
      line-height: 12px;
    }
  }
  .project-item-bottom {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: space-around;
    bottom: 0;
    width: 100%;
    font-size: 12px;
    background-color: #f2f2f2;
  }
}
</style>
