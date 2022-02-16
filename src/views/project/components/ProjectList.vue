<template>
  <div :class="isLargeDisplay ? 'project-list-pc' : 'project-list-mobile'">
    <div class="project-list-box">
      <span class="project-list-title">需求项目列表</span>
      <project-list-search />
      <div class="project-list-item">
        <template v-for="item in 8" :key="item">
          <project-list-item></project-list-item>
        </template>
      </div>
      <div class="btn">
        <n-button>更多项目...</n-button>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, onMounted, toRefs } from "vue";
import { NButton } from "naive-ui";
import ProjectListSearch from "./ProjectListSearch.vue";
import ProjectListItem from "./ProjectListItem.vue";
import useIsLargeDisplay from '@/hooks/useIsLargeDisplay'

export default {
  name: "ProjectList",
  components: { NButton, ProjectListSearch, ProjectListItem },
  setup() {
    const { isLargeDisplay } = useIsLargeDisplay();
    const state = reactive({});
    const methods = {};
    onMounted(() => { });
    return {
      isLargeDisplay,
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style scoped lang="scss">
//pc
.project-list-pc {
  margin-bottom: 20px;
  .project-list-box {
    width: 65%;
    margin: 0 auto;
  }
  .project-list-title {
    display: block;
    font-size: 32px;
    font-weight: bold;
    margin: 40px 0 15px;
  }
  .project-list-item {
    // margin: 10px 0;
    display: grid;
    grid-template-columns: repeat(4, auto); //同上
    row-gap: 10px;
    column-gap: 10px;
  }
  .btn {
    text-align: center;
    margin: 50px 0;
    button {
      width: 140px;
      height: 40px;
      border: 1px solid #797979;
    }
  }
}
//mobile
.project-list-mobile {
  margin-bottom: 00px;
  .project-list-box {
    margin: 0 6px;
  }
  .project-list-title {
    display: block;
    font-size: 20px;
    text-align: center;
    font-weight: bold;
    margin: 10px 0 15px;
  }
  .project-list-item {
    display: grid;
    grid-template-columns: repeat(3, auto); //同上
    row-gap: 4px;
    column-gap: 4px;
  }
  .btn {
    text-align: center;
    margin: 10px 0;
    button {
      border: 1px solid #797979;
    }
  }
}
</style>
