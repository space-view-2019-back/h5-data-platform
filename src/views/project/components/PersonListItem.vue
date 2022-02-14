<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NAvatar } from "naive-ui";
export default {
  name: "PersonListItem",
  setup() { },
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
        <span class="project-person-name block f-18px">Aaron Law</span>
        <span class="project-person-post single-text">10年大数据开发经验、时间管理大师</span>
        <span class="project-person-detail">专业从事遥感数据处理十余年，项目经验丰富，开发团队成熟</span>
      </div>
    </div>

    <div class="project-person-bottom">
      <div class="center flex-1">
        <span class="border-right">咨询</span>
      </div>
      <div class="center flex-1">
        <span>邀请</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.pro-person-content {
  position: relative;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.15);
  max-width: 361px;
  height: 182px;
  background-color: #fff;
  border-radius: 2px;
  overflow: hidden;
  .project-person {
    padding: 20px 20px 0;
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
    &-post {
      font-size: 12px;
      display: block;
    }
    &-detail {
      display: block;
      margin: 10px 0;
      font-size: 14px;
      line-height: 18px;
    }
  }
  .project-person-bottom {
    position: absolute;
    bottom: 0;
    width: 100%;
    justify-content: space-between;
    display: flex;
    align-items: center;
    height: 44px;
    background-color: #f7f9fa;
    border-top: 1px solid #ddd;
    .flex-1 > span {
      display: inline-block;
      line-height: 32px;
      width: 100%;
      color: #0000006d;
    }
    .border-right {
      border-right: 1px solid #e9e9e9;
    }
  }
}
</style>
