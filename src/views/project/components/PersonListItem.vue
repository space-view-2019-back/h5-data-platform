<template>
  <div :class="isLargeDisplay ? 'person-item-pc' : 'person-item-mobile'">
    <div class="project-person flex">
      <div class="project-person-icon">
        <n-avatar round src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg" />
      </div>
      <div class="project-person-info">
        <span class="project-person-name">Aaron Law</span>
        <span class="project-person-post">10年大数据开发经验、时间管理大师</span>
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

<script>
import { defineComponent, ref, reactive } from "vue";
import { NAvatar } from "naive-ui";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'

export default {
  name: "PersonListItem",
  components: {
    NAvatar,
  },
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    return {
      isLargeDisplay,
    }
  },
};
</script>

<style scoped lang="scss">
.person-item-pc {
  position: relative;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.15);
  max-width: 361px;
  min-width: 300px;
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
      flex: 1;
      color: #8d8d8d;
    }
    &-name {
      display: block;
      font-size: 18px;
      color: #333;
      font-weight: bold;
    }
    &-post {
      font-size: 12px;
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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
//mobile
.person-item-mobile {
  position: relative;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.15);
  height: 160px;
  background-color: #fff;
  border-radius: 2px;
  overflow: hidden;
  .project-person {
    padding: 6px 6px 0;
    &-info {
      color: #8d8d8d;
    }
    &-name {
      display: block;
      margin: 4px 20px 0;
      font-size: 16px;
      color: #333;
      font-weight: bold;
    }
    &-post {
      font-size: 12px;
      display: block;
    }
    &-detail {
      display: block;
      font-size: 12px;
      line-height: 14px;
      margin-top: 4px;
    }
  }
  .project-person-bottom {
    position: absolute;
    bottom: 0;
    width: 100%;
    justify-content: space-between;
    display: flex;
    align-items: center;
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
