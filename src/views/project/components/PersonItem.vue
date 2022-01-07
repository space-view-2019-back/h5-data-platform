<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NAvatar } from "naive-ui";
export default {
  name: "PersonItem",
  setup() {},
  components: {
    NAvatar,
  },
};
</script>
<template>
  <div class="pro-person-content">
    <div class="project-person flex">
      <div class="project-person-icon">
        <n-avatar
          round
          size="medium"
          src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg"
        />
      </div>
      <div class="project-person-info flex-1">
        <span class="project-person-name block f-18px">小花花</span>
        <span class="project-person-post block"
          >10年大数据开发经验、时间管理大师</span
        >
        <span class="project-person-detail block">
          专业从事遥感数据处理十余年，项目经验丰富，开发团队成熟</span
        >
      </div>
    </div>
    <div class="project-person-bottom between">
      <div class="center flex-1"><span class="border-right">咨询</span></div>
      <div class="center flex-1"><span>邀请</span></div>
    </div>
  </div>
</template>

<style scoped lang="less">
.pro-person-content {
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.15);
  .project-person {
    padding: 30px;
    background-color: #fff;
    border-bottom: 1px solid #e9e9e9;
    &-icon {
      width: 70px;
    }
    &-info {
      color: #8d8d8d;
    }
    &-name {
      color: #333;
      font-weight: bold;
    }
    &-detail {
      margin: 10px 0;
      font-size: 15px;
    }
  }
  .project-person-bottom {
    background-color: #f7f9fa;
    line-height: 65px;
    border-radius: 4px;
    .flex-1 > span {
      display: inline-block;
      line-height: 32px;
      width: 100%;
    }
    .border-right {
      border-right: 1px solid #e9e9e9;
    }
  }
}
</style>
