<template>
  <div class="project-list">
    <div class="project-list-box">
      <span class="block project-list-title">需求项目列表</span>
      <project-list-search />
      <div class="project-list-item">
        <template v-for="item in 7" :key="item">
          <project-list-item></project-list-item>
        </template>
      </div>
      <div class="btn center">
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


export default {
  name: "ProjectList",
  components: { NButton, ProjectListSearch, ProjectListItem },
  setup() {
    const state = reactive({});
    const methods = {};
    onMounted(() => { });
    return {
      ...toRefs(state),
      ...methods,
    };
  },
};
</script>

<style scoped lang="scss">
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
  .btn {
    margin: 50px 0;
    button {
      width: 140px;
      height: 40px;
      border: 1px solid #797979;
    }
  }
}
</style>
