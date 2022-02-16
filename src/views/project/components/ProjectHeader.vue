<template>
  <div :class="isLargeDisplay ? 'project-header-pc' : 'project-header-mobile'">
    <h3 class="project-header-title">项目需求对接</h3>
    <div class="project-header-content">项目轻松发布，专业人员快速对接</div>
    <div class="project-header-btn">
      <n-button type="info">查看</n-button>
    </div>
  </div>
</template>

<script>
import { } from "vue";
import { NButton } from "naive-ui";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'


export default {
  name: "ProjectHeader",
  components: { NButton },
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
.project-header-pc {
  height: 320px;
  width: 100%;
  background-color: #24bfbe;
  color: #ffffff;
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 20px;
  .project-header-content {
    font-size: 20px;
    line-height: 62px;
  }
  .project-header-title {
    line-height: 54px;
    font-size: 48px;
  }
  .project-header-btn {
    button {
      font-size: 20px;
      width: 140px;
      height: 40px;
      font-size: 100%;
      padding: 10px 18px;
    }
  }
}
//mobile
.project-header-mobile {
  margin-top: 48px;
  height: 140px;
  background-color: #24bfbe;
  color: #ffffff;
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 10px 20px;
  .project-header-title {
    font-size: 18px;
    margin: 10px 0;
  }
  .project-header-btn {
    button {
      width: 80px;
      margin-top: 20px;
    }
  }
}
</style>
