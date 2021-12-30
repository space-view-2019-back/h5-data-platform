<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NButton, NSelect, NGrid, NGi } from "naive-ui";
import ProjectItem from "./components/ProjectItem.vue";
import PersonItem from "./components/PersonItem.vue";
const options = [
  {
    label: "Norwegian Wood",
    value: "song2",
  },
  {
    label: "You Won't See",
    value: "song3",
    disabled: true,
  },
  {
    label: "In My Life",
    value: "song11",
  },
];
const value = ref<string | number | null>();
</script>
<template>
  <div class="project-container">
    <div class="project-header flex align">
      <h3 class="project-header-title">项目需求对接</h3>
      <div class="project-header-content f-20px">
        项目轻松发布，专业人员快速对接
      </div>
      <div class="project-header-btn f-20px">
        <n-button type="info">查看</n-button>
      </div>
    </div>
    <div class="project-content">
      <div class="project-list">
        <div class="project-list-box">
          <span class="block project-list-title">需求项目列表</span>
          <div class="project-list-search flex">
            <n-grid :x-gap="150" :cols="3">
              <n-gi>
                <div class="project-list-search-item flex align">
                  <div>项目类型:</div>
                  <n-select
                    v-model:value="value"
                    class="m-l-10px"
                    :options="options"
                  />
                </div>
              </n-gi>
              <n-gi>
                <div class="project-list-search-item common-flex">
                  <div>项目状态</div>
                  <n-select
                    v-model:value="value"
                    class="m-l-10px"
                    :options="options"
                  />
                </div>
              </n-gi>
              <n-gi>
                <div class="project-list-search-item flex align flex-right">
                  <div>发布时间</div>
                  <n-select
                    v-model:value="value"
                    class="m-l-10px"
                    :options="options"
                  />
                </div>
              </n-gi>
            </n-grid>
          </div>
          <div class="project-list-item">
            <template v-for="item in 8" :key="item">
              <project-item></project-item>
            </template>
          </div>
          <div class="btn center">
            <n-button>更多项目...</n-button>
          </div>
        </div>
      </div>
      <div class="person-list">
        <div class="project-list-box">
          <span class="block project-list-title">专业开发人员</span>
        </div>
        <div class="person-list-item">
          <template v-for="item in 6" :key="item">
            <person-item></person-item>
          </template>
        </div>
        <div class="btn center">
          <n-button>更多项目...</n-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.project-container {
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
        font-size: 100%;
        padding: 10px 18px;
      }
    }
  }
  .m-l-10px {
    width: 210px;
  }
  .project-content {
    .project-list {
      margin-bottom: 20px;
      &-box {
        width: 80%;
        margin: 0 auto;
      }
      &-title {
        font-size: 32px;
        font-weight: bold;
        line-height: 64px;
      }
      &-search {
        margin: 10px 0;
      }
      &-item {
        margin: 10px 0;
        display: grid;
        grid-template-columns: repeat(4, auto); //同上
        row-gap: 15px;
        column-gap: 15px;
      }
    }
    .btn {
      margin: 50px 0;
    }
  }
  .person-list {
    padding: 50px 0 100px;
    background-color: #f2f2f2;
    &-item {
      width: 80%;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(3, auto); //同上
      row-gap: 80px;
      column-gap: 60px;
    }
  }
}
</style>
