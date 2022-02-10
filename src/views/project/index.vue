<script setup lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { NButton } from "naive-ui";
import ProjectItem from "./components/ProjectItem.vue";
import PersonItem from "./components/PersonItem.vue";
import ProjectListSearch from "./components/ProjectListSearch.vue";

</script>
<template>
  <div class="project-container">
    <div class="project-header flex align">
      <h3 class="project-header-title">项目需求对接</h3>
      <div class="project-header-content f-20px">项目轻松发布，专业人员快速对接</div>
      <div class="project-header-btn f-20px">
        <n-button type="info">查看</n-button>
      </div>
    </div>
    <div class="project-content">
      <div class="project-list">
        <div class="project-list-box">
          <span class="block project-list-title">需求项目列表</span>
          <project-list-search />
          <div class="project-list-item">
            <template v-for="item in 7" :key="item">
              <project-item></project-item>
            </template>
          </div>
          <div class="btn center">
            <n-button>更多项目...</n-button>
          </div>
        </div>
      </div>
      <div class="person-list">
        <div class="person-list-box">
          <span class="block person-list-title">专业开发人员</span>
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
        width: 140px;
        height: 40px;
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
        width: 65%;
        margin: 0 auto;
      }
      &-title {
        font-size: 32px;
        font-weight: bold;
        margin: 40px 0 15px;
      }
      &-item {
        // margin: 10px 0;
        display: grid;
        grid-template-columns: repeat(4, auto); //同上
        row-gap: 10px;
        column-gap: 10px;
      }
    }
    .btn {
      margin: 50px 0;
      button {
        width: 140px;
        height: 40px;
        border: 1px solid #797979;
      }
    }
  }
  .person-list {
    padding: 80px 100px 100px;
    margin: 0 250px;
    min-width: 1200px;
    background-color: #f2f2f2;
    &-title {
      font-size: 32px;
      font-weight: bold;
      margin-bottom: 50px;
    }
    &-item {
      display: grid;
      grid-template-columns: repeat(3, auto); //同上
      row-gap: 60px;
      column-gap: 80px;
    }
  }
}
</style>
